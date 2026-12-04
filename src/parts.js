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

// Wheel cover of the Model Y Standard (18" "Aperture"), after Tesla's own pictures: satin black, a seven-sided hub cap on a
// seven-sided raised centre, seven slim spokes with chamfered edges that leave the centre at a slant (they do not point at
// the middle) and end bluntly just inside the rim, and a shallow dish of seven flat fields between them.
// Built in the XY plane, facing +Z, centre at the origin. r = radius of the cover in metres, wall = outer radius of the
// tyre wall drawn around it (the model's own rim is bigger than 18", so the wall hides the difference).
export function apertureCover(r, wall, tyre) {
  const grp = new THREE.Group(), N = 7, step = Math.PI * 2 / N, v2 = p => new THREE.Vector2(p[0], p[1]);
  // "Black" here is a dark grey a shade under the tyre's: pure black would be a hole in the picture, on a dark stage even more.
  // The shape comes from the light on the chamfers and the seven fields, so little metal and a soft gloss.
  const satin = new THREE.MeshStandardMaterial({ color: 0x3b3c40, roughness: .36, metalness: .2, envMapIntensity: 1.3, side: THREE.DoubleSide });
  const field = new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: .55, metalness: .15, side: THREE.DoubleSide, flatShading: true });
  const rubber = tyre || new THREE.MeshStandardMaterial({ color: 0x424242, roughness: .9, side: THREE.DoubleSide });
  const lathe = (pts, seg, mat) => { const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(v2), seg), mat); m.rotation.x = Math.PI / 2; grp.add(m); return m; };
  // the lathe starts at +Z of its own frame, which is "down" here: a corner of every seven-sided part points down, as on the car
  lathe([[r * .3, .0075], [r * .86, .0005]], N, field);                                    // dish: seven flat fields
  lathe([[r * .7, -.001], [r * .9, 0], [r * .975, -.003], [r, -.012]], 72, satin);        // smooth outer ring with a rolled edge
  if (wall > r) lathe([[r * .985, -.010], [(r + wall) / 2, -.002], [wall, -.012]], 72, rubber);   // tyre wall around the cover
  const prism = (top, bottom, h, z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, h, N), satin); m.rotation.x = Math.PI / 2; m.position.z = z + h / 2; grp.add(m); return m; };
  prism(r * .31, r * .37, .010, .004);     // raised centre the spokes grow out of
  prism(r * .17, r * .21, .010, .014);     // hub cap
  // spoke: a slim bar, a little wider at the rim, cut off at a slant; its line passes beside the centre (offset), which gives the turbine look
  // (the flat top is narrow, the chamfers on both sides are wide: they are what one sees)
  const off = r * .15, a0 = r * .2, a1 = r * .875, w0 = r * .065, w1 = r * .1, bev = r * .036;
  const shape = new THREE.Shape([[a0, off - w0 / 2], [a1, off - w1 / 2], [a1 - r * .05, off + w1 / 2], [a0, off + w0 / 2]].map(v2));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: .003, bevelEnabled: true, bevelThickness: .008, bevelSize: bev, bevelSegments: 1, steps: 1 });
  for (let i = 0; i < N; i++) { const s = new THREE.Mesh(geo, satin); s.rotation.z = -Math.PI / 2 + i * step; s.position.z = .006; grp.add(s); }   // along the folds of the dish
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
