// Minimal reader for Mapbox Vector Tiles (the protobuf that Home Assistant's map_tiles proxy serves): just enough for the
// mini-map. A tile is a list of layers; a layer has a name, an extent (size of the tile in its own units, usually 4096),
// a table of keys and values, and features; a feature has a type (1 point, 2 line, 3 polygon), tags (pairs of indexes into
// the key and value tables) and its geometry as drawing commands.
//
// readTile(buffer, want) → { layerName: { extent, features: [{ type, props, geom }] } }
//   want: Set of layer names to read (the others are skipped without decoding)
//   geom: array of paths, each a flat array [x0, y0, x1, y1, …] in tile units; polygon rings are closed

export function readTile(buffer, want) {
  const b = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer), dv = new DataView(b.buffer, b.byteOffset, b.byteLength), text = new TextDecoder();
  let p = 0;
  const varint = () => { let r = 0, m = 1, x; do { x = b[p++]; r += (x & 0x7f) * m; m *= 128; } while (x >= 0x80 && p <= b.length); return r; };
  const skip = wt => { if (wt === 0) varint(); else if (wt === 1) p += 8; else if (wt === 2) { const n = varint(); p += n; } else if (wt === 5) p += 4; else throw new Error('vector tile: wire type ' + wt); };
  const zig = n => (n % 2 ? -(n + 1) / 2 : n / 2);

  const value = end => {   // one entry of the value table
    let v = null;
    while (p < end) {
      const t = varint(), f = t >> 3, wt = t & 7;
      if (f === 1 && wt === 2) { const n = varint(); v = text.decode(b.subarray(p, p + n)); p += n; }
      else if (f === 2 && wt === 5) { v = dv.getFloat32(p, true); p += 4; }
      else if (f === 3 && wt === 1) { v = dv.getFloat64(p, true); p += 8; }
      else if ((f === 4 || f === 5) && wt === 0) v = varint();
      else if (f === 6 && wt === 0) v = zig(varint());
      else if (f === 7 && wt === 0) v = varint() !== 0;
      else skip(wt);
    }
    return v;
  };
  const geometry = end => {   // MoveTo (1), LineTo (2), ClosePath (7); coordinates are zigzag deltas
    const out = []; let x = 0, y = 0, cur = null;
    while (p < end) {
      const c = varint(), id = c & 7, n = c >> 3;
      if (id === 1 || id === 2) for (let i = 0; i < n && p < end; i++) { x += zig(varint()); y += zig(varint()); if (id === 1) out.push(cur = [x, y]); else if (cur) cur.push(x, y); }
      else if (id === 7 && cur) cur.push(cur[0], cur[1]);
    }
    return out;
  };
  const feature = (end, keys, values) => {
    const f = { type: 0, props: {}, geom: [] }; let tags = null;
    while (p < end) {
      const t = varint(), fld = t >> 3, wt = t & 7;
      if (fld === 2 && wt === 2) { const n = varint(), e = p + n; tags = []; while (p < e) tags.push(varint()); p = e; }   // the length first: reading it moves p
      else if (fld === 3 && wt === 0) f.type = varint();
      else if (fld === 4 && wt === 2) { const n = varint(), e = p + n; f.geom = geometry(e); p = e; }
      else skip(wt);
    }
    if (tags) for (let i = 0; i + 1 < tags.length; i += 2) f.props[keys[tags[i]]] = values[tags[i + 1]];
    return f;
  };
  const layer = end => {
    let name = '', extent = 4096; const keys = [], values = [], feats = [];   // features are decoded last: they need the tables
    while (p < end) {
      const t = varint(), f = t >> 3, wt = t & 7;
      if (wt !== 2) { if (f === 5 && wt === 0) extent = varint(); else skip(wt); continue; }
      const n = varint(), e = p + n;
      if (f === 1) name = text.decode(b.subarray(p, e));
      else if (f === 2) feats.push(p, e);
      else if (f === 3) keys.push(text.decode(b.subarray(p, e)));
      else if (f === 4) values.push(value(e));
      p = e;
    }
    if (want && !want.has(name)) return null;
    const features = [];
    for (let i = 0; i < feats.length; i += 2) { p = feats[i]; features.push(feature(feats[i + 1], keys, values)); }
    p = end;
    return { name, extent, features };
  };

  const layers = {};
  while (p < b.length) {
    const t = varint(), f = t >> 3, wt = t & 7;
    if (f === 3 && wt === 2) { const n = varint(), e = p + n, l = layer(e); if (l) layers[l.name] = l; p = e; }
    else skip(wt);
  }
  return layers;
}
