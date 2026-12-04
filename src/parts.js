// Pieces of the car model.
// In the GLB a material is one mesh, but inside a mesh every panel is a separate "island" of connected triangles:
// a door skin, a window, a handle, a wheel spoke. These helpers find the islands and move some of them into a mesh
// of their own, so they can be hidden, given another material, or swung open on a hinge.
// All boxes are fractions of the car box: x 0 = rear … 1 = front, y 0 = ground … 1 = roof, z 0 = left … 1 = right.
import * as THREE from 'three';

// islands of a mesh: { of(vertex) → island, list: all islands, F: position of every vertex in box fractions }; an island is { n, lo:[x,y,z], hi:[x,y,z] }
export function islandsOf(o, box) {
  if (o.userData.gftIsl) return o.userData.gftIsl;
  const g = o.geometry, pos = g.attributes.position, idx = g.index, n = pos.count;
  const par = new Int32Array(n); for (let i = 0; i < n; i++) par[i] = i;
  const find = i => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
  const join = (a, b) => { a = find(a); b = find(b); if (a !== b) par[a] = b; };
  const seen = new Map();   // vertices at the same place belong together (the exporter splits them at hard edges)
  for (let i = 0; i < n; i++) { const k = pos.getX(i).toFixed(4) + ',' + pos.getY(i).toFixed(4) + ',' + pos.getZ(i).toFixed(4); const j = seen.get(k); if (j === undefined) seen.set(k, i); else join(i, j); }
  if (idx) for (let i = 0; i < idx.count; i += 3) { join(idx.getX(i), idx.getX(i + 1)); join(idx.getX(i), idx.getX(i + 2)); }
  const L = box.max.x - box.min.x, H = box.max.y - box.min.y, W = box.max.z - box.min.z, v = new THREE.Vector3();
  const F = new Float32Array(n * 3), map = new Map();
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
    const f = [(v.x - box.min.x) / L, (v.y - box.min.y) / H, (v.z - box.min.z) / W]; F[i * 3] = f[0]; F[i * 3 + 1] = f[1]; F[i * 3 + 2] = f[2];
    const r = find(i); let c = map.get(r); if (!c) map.set(r, c = { n: 0, lo: [9, 9, 9], hi: [-9, -9, -9] });
    c.n++; for (let j = 0; j < 3; j++) { if (f[j] < c.lo[j]) c.lo[j] = f[j]; if (f[j] > c.hi[j]) c.hi[j] = f[j]; }
  }
  return o.userData.gftIsl = { of: i => map.get(find(i)), F, list: [...map.values()] };
}

// is the island completely inside the box [x0, x1, y0, y1, z0, z1]?
export const inBox = (c, b) => c.lo[0] >= b[0] && c.hi[0] <= b[1] && c.lo[1] >= b[2] && c.hi[1] <= b[3] && c.lo[2] >= b[4] && c.hi[2] <= b[5];
// the same box on the other side of the car
export const mirror = b => [b[0], b[1], b[2], b[3], 1 - b[5], 1 - b[4]];

// Moves the triangles for which pick(island, x, y, z of the triangle's centre) is true into a new mesh.
// The new mesh shares the vertices and the material and sits exactly where the triangles were. null if nothing was picked.
export function carve(o, box, pick) {
  const g = o.geometry, idx = g.index; if (!idx) return null;
  const isl = islandsOf(o, box), F = isl.F, keep = [], take = [];
  for (let t = 0; t < idx.count; t += 3) {
    const i = idx.getX(t), j = idx.getX(t + 1), k = idx.getX(t + 2);
    (pick(isl.of(i), (F[i * 3] + F[j * 3] + F[k * 3]) / 3, (F[i * 3 + 1] + F[j * 3 + 1] + F[k * 3 + 1]) / 3, (F[i * 3 + 2] + F[j * 3 + 2] + F[k * 3 + 2]) / 3) ? take : keep).push(i, j, k);
  }
  if (!take.length) return null;
  if (!keep.length) return o;   // the whole mesh was picked: nothing to split
  const ng = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(g.attributes)) ng.setAttribute(k, a);
  ng.setIndex(take); ng.boundingSphere = g.boundingSphere; ng.boundingBox = g.boundingBox;
  g.setIndex(keep);
  const m = new THREE.Mesh(ng, o.material); m.name = (o.name || 'part') + '_piece';
  m.castShadow = o.castShadow; m.receiveShadow = o.receiveShadow; m.userData.gftIsl = isl;
  m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale);
  o.parent.add(m); m.updateMatrixWorld(true);
  return m;
}

// Wheel cover of the Model Y Standard ("Aperture", 18"), built from a description of its face rather than from parts:
// a domed disc, highest at about 0.7 of its radius; seven flat spokes that are let INTO the dome (a few millimetres
// lower, with a fine groove around each); every spoke has one edge on a radius and lies beside it, which gives the
// turbine look; a seven-sided cap in a round well in the middle; a small opening for the valve at the end of one spoke.
// The proportions were measured on a reference model of the car; the geometry itself is made here.
//
// coverDepth(x, y): how far the face lies below its highest point, in millimetres on the real part (529 mm across);
// x, y in units of the cover's radius, seen from outside (x to the right, y up). Returns [depth, groove 0…1, hole 0…1].
const N7 = 7, STEP7 = Math.PI * 2 / N7, EDGE0 = 16.5 * Math.PI / 180;
const lerpT = (t, x) => { let i = 1; while (i < t.length - 1 && x > t[i][0]) i++; const a = t[i - 1], b = t[i], k = Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * k; };
const ramp = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const FIELD = [[.34, 6.6], [.40, 5.4], [.70, 0], [.78, .8], [.85, 3.8], [.90, 6.9], [.95, 9.8], [1, 13], [1.05, 17]];   // the dome between the spokes
const SPOKE = [[.30, 9.7], [.40, 8.6], [.60, 6.3], [.76, 7], [.80, 9.2], [.84, 12.4], [.90, 14.5]];                       // the floor of a spoke
export function coverDepth(x, y) {
  const rho = Math.hypot(x, y);
  let d = lerpT(FIELD, rho), groove = 0, hole = 0;
  // the seven spokes: bars beside the radius at EDGE0 + k * 51.4°, about 0.19 wide, from the well out to 0.885
  for (let k = 0; k < N7; k++) {
    const a = EDGE0 + k * STEP7, c = Math.cos(a), s = Math.sin(a), u = x * c + y * s, v = -x * s + y * c;   // u along the radius, v across (to the left of it)
    if (u < .1 || u > .95 || v > .06 || v < -.26) continue;
    const w = .195 - .04 * Math.max(0, Math.min(1, (u - .4) / .45)), hw = w / 2, hl = (.885 - .2) / 2, rad = .045;
    // distance to a rounded bar (negative inside)
    const qx = Math.abs(u - (.2 + hl)) - (hl - rad), qy = Math.abs(v + hw) - (hw - rad);
    const sd = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
    if (sd > .02) continue;
    const inside = 1 - ramp(-.004, .018, sd), trench = sd < 0 ? 1 - ramp(.006, .03, -sd) : 1 - ramp(0, .012, sd);   // the fine groove just inside the edge
    const floor = lerpT(SPOKE, rho) + 2.3 * trench;
    if (floor > d) d += (floor - d) * inside;
    groove = Math.max(groove, inside * (.86 + .14 * trench));
    if (k === 2) {   // the opening for the valve, near the end of this spoke
      const hx = Math.abs(u - .795) - .03, hy = Math.abs(v + hw) - .022, hs = Math.hypot(Math.max(hx, 0), Math.max(hy, 0)) + Math.min(Math.max(hx, hy), 0) - .014;
      const h = 1 - ramp(-.006, .006, hs); if (h > 0) { d += 9 * h; hole = Math.max(hole, h); }
    }
  }
  // the well around the cap, and the seven-sided cap in it (a corner up)
  const well = 1 - ramp(.335, .385, rho); if (well > 0) { d += (9.7 - d) * well; groove = Math.max(groove * (1 - well), .35 * well); }
  let hep = -1; for (let k = 0; k < N7; k++) { const a = Math.PI / 2 + STEP7 / 2 + k * STEP7; hep = Math.max(hep, x * Math.cos(a) + y * Math.sin(a)); }
  const cap = 1 - ramp(.158, .19, hep); if (cap > 0) { d += (3 - d) * cap; groove *= 1 - cap; }
  return [d, groove, hole];
}
// the face as two pictures for the material: the slopes (normal map) and where it is darker (grooves, the valve opening)
let coverTex = null;
function coverMaps() {
  if (coverTex) return coverTex;
  const S = 768, D = new Float32Array(S * S), cn = document.createElement('canvas'), cc = document.createElement('canvas'); cn.width = cn.height = cc.width = cc.height = S;
  const gn = cn.getContext('2d'), gc = cc.getContext('2d'), In = gn.createImageData(S, S), Ic = gc.createImageData(S, S), pn = In.data, pc = Ic.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const x = (i + .5) / S * 2 - 1, y = 1 - (j + .5) / S * 2, r = coverDepth(x, y), o = (j * S + i) * 4;
    D[j * S + i] = r[0]; const g = Math.round(255 * Math.max(0, 1 - .55 * r[1] - .95 * r[2]));   // what lies lower is darker (it gets less light): the spokes read as a dark star under the lighter fields, as on the car
    pc[o] = pc[o + 1] = pc[o + 2] = g; pc[o + 3] = 255;
  }
  const k = S / 2 / 264.5 * 1.25;   // millimetres of depth per pixel → slope; a touch stronger than true, the relief is shallow
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const l = D[j * S + Math.max(0, i - 1)], rr = D[j * S + Math.min(S - 1, i + 1)], up = D[Math.max(0, j - 1) * S + i], dn = D[Math.min(S - 1, j + 1) * S + i];
    let nx = (rr - l) / 2 * k, ny = (up - dn) / 2 * k; const n = 1 / Math.hypot(nx, ny, 1), o = (j * S + i) * 4;   // depth grows inwards: the normal leans towards the deeper side
    nx *= n; ny *= n; pn[o] = Math.round((nx * .5 + .5) * 255); pn[o + 1] = Math.round((ny * .5 + .5) * 255); pn[o + 2] = Math.round((n * .5 + .5) * 255); pn[o + 3] = 255;
  }
  gn.putImageData(In, 0, 0); gc.putImageData(Ic, 0, 0);
  const tn = new THREE.CanvasTexture(cn), tc = new THREE.CanvasTexture(cc); tc.colorSpace = THREE.SRGBColorSpace; tn.anisotropy = tc.anisotropy = 4;
  return (coverTex = { normal: tn, shade: tc });
}
let coverGeo = null;
function coverGeometry() {   // the face as a shallow relief: enough for the outline against the tyre; the fine shape is in the normal map
  if (coverGeo) return coverGeo;
  const NR = 40, NT = N7 * 20, pos = [], uv = [], nor = [], idx = [];
  for (let j = 0; j <= NR; j++) for (let i = 0; i < NT; i++) {
    const rho = j / NR, a = i / NT * Math.PI * 2, x = rho * Math.cos(a), y = rho * Math.sin(a);
    pos.push(x, y, (13 - coverDepth(x, y)[0]) / 264.5); uv.push(x / 2 + .5, y / 2 + .5); nor.push(0, 0, 1);
  }
  for (let j = 0; j < NR; j++) for (let i = 0; i < NT; i++) { const a = j * NT + i, b = j * NT + (i + 1) % NT, c = a + NT, d = b + NT; if (j) idx.push(a, b, c); idx.push(b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  return (coverGeo = g);
}
// Built in the XY plane, facing +Z, centre at the origin, its edge at z = 0. r = radius of the cover in metres, wall = outer
// radius of the tyre wall drawn around it (where the model's own rim is bigger than 18", the wall hides the difference).
export function apertureCover(r, wall, tyre) {
  const grp = new THREE.Group(), maps = coverMaps();
  // "Black" here is a very dark grey: pure black would be a hole in the picture, on a dark stage even more. Satin, like the plastic.
  const satin = new THREE.MeshStandardMaterial({ color: 0x3c3d42, map: maps.shade, normalMap: maps.normal, normalScale: new THREE.Vector2(1, 1), roughness: .58, metalness: .05, envMapIntensity: .8, side: THREE.DoubleSide });
  const face = new THREE.Mesh(coverGeometry(), satin); face.scale.set(r, r, r); grp.add(face);
  const rubber = tyre || new THREE.MeshStandardMaterial({ color: 0x424242, roughness: .9, side: THREE.DoubleSide });
  if (wall > r) { const m = new THREE.Mesh(new THREE.LatheGeometry([[r * .99, -.004], [(r + wall) / 2, .002], [wall, -.012]].map(p => new THREE.Vector2(p[0], p[1])), 72), rubber); m.rotation.x = Math.PI / 2; grp.add(m); }   // tyre wall around the cover
  grp.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
  return grp;
}

// Front trunk under the hood: a dark cover with a rounded opening and the tub below it (the model has nothing there).
// len, wid: size of the cover in metres; the group lies in its own XZ plane (x forward), origin at the centre of the cover.
export function frunkTub(len, wid) {
  const grp = new THREE.Group();
  const cover = new THREE.MeshStandardMaterial({ color: 0x1c1d20, roughness: .8, side: THREE.DoubleSide });
  const tub = new THREE.MeshStandardMaterial({ color: 0x141517, roughness: .92, side: THREE.BackSide });
  const round = (w, h, rad) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + rad, y); s.lineTo(x + w - rad, y); s.quadraticCurveTo(x + w, y, x + w, y + rad); s.lineTo(x + w, y + h - rad); s.quadraticCurveTo(x + w, y + h, x + w - rad, y + h); s.lineTo(x + rad, y + h); s.quadraticCurveTo(x, y + h, x, y + h - rad); s.lineTo(x, y + rad); s.quadraticCurveTo(x, y, x + rad, y); return s; };
  const tl = len * .52, tw = wid * .62, tx = len * .06, depth = .26;   // the tub sits a little towards the front
  const plate = round(len, wid, .09);
  plate.holes.push(new THREE.Path(round(tl, tw, .07).getPoints(8).map(p => new THREE.Vector2(p.x + tx, p.y))));
  const top = new THREE.Mesh(new THREE.ShapeGeometry(plate, 8), cover); top.rotation.x = -Math.PI / 2; grp.add(top);   // shape XY → ground plane XZ
  const box = new THREE.Mesh(new THREE.BoxGeometry(tl, depth, tw), tub); box.position.set(tx, -depth / 2 - .002, 0); grp.add(box);
  grp.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
  return grp;
}

// Licence plate as a picture: white plate, optional blue EU band with the country letter, black text.
// A space in the text is the gap between the groups; on a German plate the first gap carries the two round seals.
export function plateCanvas(text, country) {
  const W = 1040, H = 220, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), r = 18;
  const rr = (a, b, w, h, rad) => { x.beginPath(); x.moveTo(a + rad, b); x.arcTo(a + w, b, a + w, b + h, rad); x.arcTo(a + w, b + h, a, b + h, rad); x.arcTo(a, b + h, a, b, rad); x.arcTo(a, b, a + w, b, rad); x.closePath(); };
  x.fillStyle = '#f7f7f5'; rr(0, 0, W, H, r); x.fill();
  let left = 26;
  if (country) {
    const bw = 92; x.save(); rr(0, 0, W, H, r); x.clip(); x.fillStyle = '#0b3aa8'; x.fillRect(0, 0, bw, H); x.restore();
    x.fillStyle = '#ffd400'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.beginPath(); x.arc(bw / 2 + Math.cos(a) * 24, 62 + Math.sin(a) * 24, 3.4, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#fff'; x.font = '700 56px "Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.fillText(String(country).toUpperCase().slice(0, 3), bw / 2, H - 34);
    left = bw + 20;
  }
  x.lineWidth = 6; x.strokeStyle = '#111'; rr(3, 3, W - 6, H - 6, r - 2); x.stroke();
  // text: groups separated by spaces (a hyphen counts as a space); fitted to the free width.
  // German plates are often typed without the gaps ("M-AB1234E"): there the letters and the number are split as well.
  const german = /^d$/i.test(country || '');
  let clean = String(text || '').toUpperCase().replace(/-/g, ' ').trim();
  if (german) clean = clean.replace(/([A-ZÄÖÜ])(\d)/g, '$1 $2');
  const groups = clean.split(/\s+/).filter(Boolean), seals = german && groups.length > 1;
  x.fillStyle = '#111'; x.textAlign = 'left'; x.textBaseline = 'middle';
  const font = px => `700 ${px}px "Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif`;
  const gap = px => px * .22, sealW = px => px * .42;
  const width = px => { x.font = font(px); return groups.reduce((a, g) => a + x.measureText(g).width, 0) + gap(px) * Math.max(0, groups.length - 1) + (seals ? sealW(px) : 0); };
  let px = 176; const room = W - left - 26; while (px > 60 && width(px) > room) px -= 4;
  x.font = font(px);
  let cx = left + (room - width(px)) / 2;
  groups.forEach((g, i) => {
    x.fillStyle = '#111'; x.fillText(g, cx, H / 2 + px * .04); cx += x.measureText(g).width;
    if (i === groups.length - 1) return;
    if (i === 0 && seals) {   // registration seal and inspection sticker
      const sx = cx + gap(px) * .5 + sealW(px) / 2, rad = sealW(px) * .46;
      x.fillStyle = '#c9ccd1'; x.beginPath(); x.arc(sx, H / 2 - rad * 1.12, rad, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#7fb069'; x.beginPath(); x.arc(sx, H / 2 + rad * 1.12, rad, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 2; for (const dy of [-1.12, 1.12]) { x.beginPath(); x.arc(sx, H / 2 + rad * dy, rad, 0, Math.PI * 2); x.stroke(); }
      cx += sealW(px);
    }
    cx += gap(px);
  });
  return c;
}
