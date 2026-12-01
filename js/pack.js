/* Acomodo de piezas en hojas: MaxRects con la regla "mejor lado corto" y rotación libre
   (la melamina blanca no tiene veta). Medidas en cm. */
(function (global) {
  'use strict';
  function packSheets(items, opt) {
    const sorts = [
      (a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h) || b.w * b.h - a.w * a.h,
      (a, b) => b.w * b.h - a.w * a.h,
      (a, b) => Math.min(b.w, b.h) - Math.min(a.w, a.h) || b.w * b.h - a.w * a.h,
      (a, b) => (b.w + b.h) - (a.w + a.h),
    ];
    let best = null;
    for (const so of sorts) for (const rule of ['bssf', 'baf', 'blsf']) {
      const r = packOnce(items, opt, so, rule);
      const last = r.length ? r[r.length - 1].reduce((a, q) => a + q.w * q.h, 0) : 0;
      if (!best || r.length < best.n || (r.length === best.n && last < best.last)) best = { n: r.length, last, r };
    }
    return best.r;
  }
  function packOnce(items, opt, sortFn, rule) {
    const SW = opt.w, SH = opt.h, trim = opt.trim, kerf = opt.kerf;
    const bw = SW - 2 * trim, bh = SH - 2 * trim;
    const rects = [];
    items.forEach(it => { for (let i = 0; i < it.qty; i++) rects.push({ id: it.id, w: it.L + kerf, h: it.W + kerf }); });
    rects.sort(sortFn);
    const sheets = [];
    const newBin = () => ({ free: [{ x: 0, y: 0, w: bw, h: bh }], used: [] });
    function place(bin, r) {
      let best = null;
      for (const f of bin.free) {
        for (const [w, h, rot] of [[r.w, r.h, false], [r.h, r.w, true]]) {
          if (w <= f.w + 1e-6 && h <= f.h + 1e-6) {
            let ss = Math.min(f.w - w, f.h - h), ls = Math.max(f.w - w, f.h - h);
            if (rule === 'baf') { ls = ss; ss = f.w * f.h - w * h; }
            else if (rule === 'blsf') { const t = ss; ss = ls; ls = t; }
            if (!best || ss < best.ss || (ss === best.ss && ls < best.ls)) best = { x: f.x, y: f.y, w, h, rot, ss, ls };
          }
        }
      }
      if (!best) return false;
      const n = { x: best.x, y: best.y, w: best.w, h: best.h };
      const out = [];
      for (const f of bin.free) {
        if (n.x >= f.x + f.w || n.x + n.w <= f.x || n.y >= f.y + f.h || n.y + n.h <= f.y) { out.push(f); continue; }
        if (n.x > f.x) out.push({ x: f.x, y: f.y, w: n.x - f.x, h: f.h });
        if (n.x + n.w < f.x + f.w) out.push({ x: n.x + n.w, y: f.y, w: f.x + f.w - n.x - n.w, h: f.h });
        if (n.y > f.y) out.push({ x: f.x, y: f.y, w: f.w, h: n.y - f.y });
        if (n.y + n.h < f.y + f.h) out.push({ x: f.x, y: n.y + n.h, w: f.w, h: f.y + f.h - n.y - n.h });
      }
      bin.free = out.filter((a, i) => !out.some((b, j) => j !== i && a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h && (j < i || a.x !== b.x || a.y !== b.y || a.w !== b.w || a.h !== b.h)));
      bin.used.push({ id: r.id, x: n.x + trim, y: n.y + trim, w: n.w - kerf, h: n.h - kerf });
      return true;
    }
    for (const r of rects) {
      let ok = false;
      for (const b of sheets) if (place(b, r)) { ok = true; break; }
      if (!ok) { const b = newBin(); sheets.push(b); if (!place(b, r)) throw new Error('La pieza ' + r.id + ' no cabe en la hoja'); }
    }
    return sheets.map(b => b.used);
  }
  global.packSheets = packSheets;
})(window);
