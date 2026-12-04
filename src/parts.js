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

// Wheel cover of the Model Y Standard (18" "Aperture"): a flat black disc with five swept blades and a seven-sided hub.
// Built in the XY plane, facing +Z, centre at the origin. r = radius in metres.
export function apertureCover(r) {
  const grp = new THREE.Group();
  const base = new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: .7, metalness: .1, side: THREE.DoubleSide });
  const blade = new THREE.MeshStandardMaterial({ color: 0x1d1e21, roughness: .36, metalness: .3 });
  const hub = new THREE.MeshStandardMaterial({ color: 0x161719, roughness: .3, metalness: .35 });
  // dished disc: a very flat cone so the light runs over it, with a rounded rim
  const disc = new THREE.Mesh(new THREE.LatheGeometry([[0, .012], [r * .2, .012], [r * .55, .006], [r * .9, 0], [r * .97, -.004], [r, -.014]].map(p => new THREE.Vector2(p[0], p[1])), 56), base);
  disc.rotation.x = Math.PI / 2; grp.add(disc);
  // five wide blades from the hub to the rim, swept back; the narrow gaps between them are the dark "apertures"
  const pt = (rad, deg) => new THREE.Vector2(Math.cos(deg * Math.PI / 180) * rad, Math.sin(deg * Math.PI / 180) * rad);
  const shape = new THREE.Shape([pt(r * .21, -24), pt(r * .21, 14), pt(r * .58, 34), pt(r * .93, 54), pt(r * .93, 4), pt(r * .58, -6)]);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: .005, bevelEnabled: true, bevelThickness: .004, bevelSize: .004, bevelSegments: 1, steps: 1 });
  for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(geo, blade); b.rotation.z = i * Math.PI * 2 / 5; b.position.z = .004; grp.add(b); }
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * .21, r * .24, .014, 7), hub); cap.rotation.x = Math.PI / 2; cap.position.z = .016; grp.add(cap);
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
  // text: groups separated by spaces; fitted to the free width
  const groups = String(text || '').trim().toUpperCase().split(/\s+/).filter(Boolean), seals = /^d$/i.test(country || '') && groups.length > 1;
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
