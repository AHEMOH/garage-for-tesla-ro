// Mostra o que tem um .glb: materiais (com nº de triângulos e caixa), nós e extensões.
// uso: node models/tools/peek.mjs <ficheiro.glb>
import { NodeIO, getBounds } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(process.argv[2]); const root = doc.getRoot(); const sc = root.listScenes()[0];
const B = getBounds(sc); console.log('caixa', B.min.map(x => x.toFixed(3)), B.max.map(x => x.toFixed(3)));
console.log('extensões', root.listExtensionsUsed().map(e => e.extensionName).join(', '));
const st = new Map();
for (const n of root.listNodes()) { const m = n.getMesh(); if (!m) continue; for (const p of m.listPrimitives()) { const mat = p.getMaterial(); const k = mat?.getName() ?? '(nenhum)'; const t = (p.getIndices()?.getCount() ?? p.getAttribute('POSITION').getCount()) / 3; const s = st.get(k) || st.set(k, { t: 0, nodes: new Set(), mat }).get(k); s.t += t; s.nodes.add(n.getName()); } }
let tot = 0;
for (const [k, s] of [...st].sort((a, b) => b[1].t - a[1].t)) { tot += s.t; const m = s.mat; console.log(k.padEnd(34), String(s.t).padStart(8), m ? `cor=${m.getBaseColorFactor().map(x => x.toFixed(2))} met=${m.getMetallicFactor()} rough=${m.getRoughnessFactor()} alpha=${m.getAlphaMode()} tex=${!!m.getBaseColorTexture()} trans=${!!m.getExtension('KHR_materials_transmission')}` : '', '| nós:', [...s.nodes].slice(0, 4).join(', '), s.nodes.size > 4 ? `(+${s.nodes.size - 4})` : ''); }
console.log('triângulos', tot, 'nós', root.listNodes().length, 'materiais', root.listMaterials().length);
console.log('nomes de nós:', root.listNodes().map(n => n.getName()).slice(0, 120).join(' | '));
