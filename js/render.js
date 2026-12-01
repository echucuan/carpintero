/* Dibujo de planos (SVG) y armado de las vistas de despiece y manual. */
(function (global) {
  'use strict';
  const f = n => { const s = (Math.round(n * 100) / 100).toFixed(2); return s.replace(/\.?0+$/, ''); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const SYM = {
    cf: ['Confirmat en cara', 'Ø7 mm pasante', 'var(--c-conf)'],
    ce: ['Confirmat en canto', 'Ø5 mm × 50 mm de fondo', 'var(--c-conf)'],
    de: ['Taquete en canto', 'Ø8 mm × 20 mm de fondo', 'var(--c-dowel)'],
    df: ['Taquete en cara', 'Ø8 mm × 12 mm de fondo', 'var(--c-dowel)'],
    cup: ['Cazoleta de bisagra', 'Ø35 mm × 13 mm de fondo', 'var(--c-cup)'],
    pin: ['Soporte de entrepaño', 'Ø5 mm × 10 mm de fondo', 'var(--c-pin)'],
    pl: ['Guía para pija', 'Ø3 mm (Ø4 en frentes interiores)', 'var(--fg)'],
    hd: ['Jaladera', 'Ø5 mm pasante, desde el frente', 'var(--c-handle)'],
    sl: ['Eje de corredera', 'línea a lápiz, no se perfora', 'var(--c-slide)'],
  };

  function sym(k, x, y, s, edge, depth) {
    const c = SYM[k][2];
    if (k === 'cf') { const r = 0.9 * s; return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/><path d="M${f(x - r * 1.5)} ${f(y)}H${f(x + r * 1.5)}M${f(x)} ${f(y - r * 1.5)}V${f(y + r * 1.5)}" stroke="${c}" stroke-width="${f(.12 * s)}"/>`; }
    if (k === 'ce' || k === 'de') {
      const d = depth, [dx, dy] = { L: [d, 0], R: [-d, 0], T: [0, d], B: [0, -d] }[edge];
      return `<path d="M${f(x)} ${f(y)}l${f(dx)} ${f(dy)}" stroke="${c}" stroke-width="${f(.35 * s)}" stroke-dasharray="${f(.6 * s)} ${f(.4 * s)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(.6 * s)}" fill="${c}"/>`;
    }
    if (k === 'df') { const r = .8 * s; return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="${c}" stroke-width="${f(.25 * s)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .35)}" fill="${c}"/>`; }
    if (k === 'cup') return `<circle cx="${f(x)}" cy="${f(y)}" r="1.75" fill="var(--c-cup-soft)" stroke="${c}" stroke-width="${f(.15 * s)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(.18 * s)}" fill="${c}"/>`;
    if (k === 'pin') return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(.5 * s)}" fill="var(--paper)" stroke="${c}" stroke-width="${f(.2 * s)}"/>`;
    if (k === 'pl') { const r = .5 * s; return `<path d="M${f(x - r)} ${f(y - r)}L${f(x + r)} ${f(y + r)}M${f(x - r)} ${f(y + r)}L${f(x + r)} ${f(y - r)}" stroke="${c}" stroke-width="${f(.18 * s)}"/>`; }
    if (k === 'hd') return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(.55 * s)}" fill="${c}"/>`;
    return '';
  }
  function legendSvg(k) {
    let inner;
    if (k === 'ce' || k === 'de') inner = sym(k, 1, 3, 1, 'L', 4);
    else if (k === 'sl') inner = '<path d="M1 3H6" stroke="var(--c-slide)" stroke-width=".5"/>';
    else inner = sym(k, 3.5, 3, 1);
    return `<svg viewBox="0 0 7 6" width="34" height="29" aria-hidden="true">${inner}</svg>`;
  }

  function pieceView(p) {
    // devuelve {intro, xlabel, ylabel, labels, canto(edges), flipY, slidesAxis}
    const v = { flipY: !!p.flipY, labels: {}, canto: [] };
    if (p.kind === 'V') {
      const cost = p.names.every(n => n.startsWith('Costado'));
      v.intro = cost
        ? (p.qty > 1 ? 'Vista de la cara interior del costado izquierdo. El derecho se perfora igual, en espejo: las medidas son las mismas desde el piso y desde el canto frontal.' : 'Vista de la cara interior (la que mira hacia dentro del mueble), con el piso a la izquierda.')
        : 'Vista de la cara izquierda, con la orilla de abajo a la izquierda. Los confirmat en cara atraviesan la pieza; la nota dice de qué lado entra cada uno.';
      v.xlabel = cost ? 'x: altura desde el piso' : 'x: desde la orilla de abajo';
      v.ylabel = 'y: desde el canto frontal';
      v.canto = ['T']; v.labels = { T: 'canto frontal', B: 'orilla trasera', L: 'abajo', R: 'arriba' };
      v.slidesAxis = 'x';
    } else if (p.kind === 'H') {
      v.intro = 'Vista desde arriba, con el canto frontal arriba en el dibujo. Revisa en la tabla qué barrenos van por la cara de abajo.';
      v.xlabel = 'x: desde el extremo izquierdo'; v.ylabel = 'y: desde el canto frontal';
      v.canto = ['T']; v.labels = { T: 'canto frontal' };
    } else if (p.kind === 'Z') {
      v.intro = 'Vista de frente.'; v.xlabel = 'x: desde el extremo izquierdo'; v.ylabel = 'y: desde el piso';
    } else if (p.kind === 'door') {
      const side = p.mirror === 'both' ? 'Vista de la cara interior de la puerta izquierda. La derecha es igual, en espejo.' : (p.mirror ? 'Vista de la cara interior. Esta puerta lleva las bisagras del lado derecho: el dibujo está girado para medir siempre desde el lado de las bisagras.' : 'Vista de la cara interior, con las bisagras del lado izquierdo.');
      v.intro = side + ' Las bases van en: ' + (p.hingeOn || '').toLowerCase() + (p.recta ? '.' : ' (bisagra semicodo).');
      v.xlabel = 'x: desde el lado de las bisagras'; v.ylabel = 'y: desde la orilla de abajo';
      v.canto = ['T', 'B', 'L', 'R']; v.labels = { L: 'lado bisagras' };
    } else if (p.kind === 'flap') {
      v.intro = 'Vista de la cara interior. Las bisagras van en el canto de arriba y abre hacia arriba con 2 pistones.';
      v.xlabel = 'x: desde el extremo izquierdo'; v.ylabel = 'y: desde la orilla de abajo';
      v.canto = ['T', 'B', 'L', 'R']; v.labels = { T: 'lado bisagras' };
    } else if (p.kind === 'dfront') {
      v.intro = 'Vista de frente. Se atornilla desde adentro de la caja; aquí solo se barrena la jaladera.';
      v.xlabel = 'x: desde el extremo izquierdo'; v.ylabel = 'y: desde la orilla de abajo'; v.canto = ['T', 'B', 'L', 'R'];
    } else if (p.kind === 'kside') {
      v.intro = 'Vista de la cara exterior, con el frente del cajón a la izquierda.'; v.xlabel = 'x: desde el frente'; v.ylabel = 'y: desde la orilla de abajo'; v.canto = ['T']; v.labels = { L: 'frente' };
    } else if (p.kind === 'kfront') {
      v.intro = 'Solo esta pieza (la del frente de cada caja) lleva guías. Por ahí entran las pijas que sujetan el frente exterior.'; v.xlabel = 'x: desde el extremo izquierdo'; v.ylabel = 'y: desde la orilla de abajo'; v.canto = ['T'];
    } else if (p.kind === 'kbottom') {
      v.intro = 'Vista desde abajo. Las pijas suben al canto de los laterales y de los frentes interiores.'; v.xlabel = 'x: desde el extremo izquierdo'; v.ylabel = 'y: desde el frente'; v.labels = { T: 'frente' };
    } else { v.intro = ''; v.xlabel = 'x'; v.ylabel = 'y'; }
    return v;
  }

  function pieceSvg(p, v) {
    const L = p.L, W = p.W, flip = v.flipY;
    const s = Math.max(0.45, Math.min(2.0, Math.max(L, W) / 110));
    const m = 6 * s + 4;
    const vbW = L + 2 * m, vbH = W + 1.6 * m + 3 * s;
    const Y = y => flip ? W - y : y;
    const out = [];
    out.push(`<rect x="0" y="0" width="${f(L)}" height="${f(W)}" fill="var(--paper)" stroke="var(--fg)" stroke-width="${f(.18 * s)}"/>`);
    (v.canto || []).forEach(e => {
      const sg = { T: [0, 0, L, 0], B: [0, W, L, W], L: [0, 0, 0, W], R: [L, 0, L, W] }[e];
      out.push(`<path d="M${f(sg[0])} ${f(sg[1])}L${f(sg[2])} ${f(sg[3])}" stroke="var(--c-canto)" stroke-width="${f(.7 * s)}"/>`);
    });
    (p.slides || []).forEach(sl => {
      if (v.slidesAxis === 'x') {
        out.push(`<path d="M${f(sl.y)} ${f(sl.x0)}V${f(sl.x1)}" stroke="var(--c-slide)" stroke-width="${f(.45 * s)}"/>`);
        out.push(`<text x="${f(sl.y)}" y="${f(W + 2.6 * s)}" text-anchor="middle" font-size="${f(1.5 * s)}" fill="var(--c-slide)" font-family="var(--f-mono)">${f(sl.y)}</text>`);
      } else {
        const y = Y(sl.y);
        out.push(`<path d="M${f(sl.x0)} ${f(y)}H${f(sl.x1)}" stroke="var(--c-slide)" stroke-width="${f(.45 * s)}"/>`);
        out.push(`<text x="${f(sl.x0 + 1 * s)}" y="${f(y - 0.7 * s)}" font-size="${f(1.4 * s)}" fill="var(--c-slide)" font-family="var(--f-mono)">eje ${f(sl.y)}</text>`);
      }
    });
    p.holes.forEach(h => h.xs.forEach(x => h.ys.forEach(y => {
      if (h.k === 'ce' || h.k === 'de') out.push(sym(h.k, x, Y(y), s, flip ? ({ T: 'B', B: 'T' }[h.edge] || h.edge) : h.edge, h.d));
      else out.push(sym(h.k, x, Y(y), s));
    })));
    const fs = 1.7 * s, dm = -m * 0.55;
    out.push(`<path d="M0 ${f(dm)}H${f(L)}M0 ${f(dm - .8 * s)}v${f(1.6 * s)}M${f(L)} ${f(dm - .8 * s)}v${f(1.6 * s)}" stroke="var(--c-dim)" stroke-width="${f(.12 * s)}"/>`);
    out.push(`<text x="${f(L / 2)}" y="${f(dm - .7 * s)}" text-anchor="middle" font-size="${f(fs)}" fill="var(--c-dim)" font-family="var(--f-mono)" font-weight="600">${f(L)}</text>`);
    out.push(`<path d="M${f(dm)} 0V${f(W)}M${f(dm - .8 * s)} 0h${f(1.6 * s)}M${f(dm - .8 * s)} ${f(W)}h${f(1.6 * s)}" stroke="var(--c-dim)" stroke-width="${f(.12 * s)}"/>`);
    out.push(`<text x="${f(dm - .8 * s)}" y="${f(W / 2)}" text-anchor="middle" font-size="${f(fs)}" fill="var(--c-dim)" font-family="var(--f-mono)" font-weight="600" transform="rotate(-90 ${f(dm - .8 * s)} ${f(W / 2)})">${f(W)}</text>`);
    out.push(`<circle cx="0" cy="${f(flip ? W : 0)}" r="${f(.6 * s)}" fill="var(--c-dim)"/>`);
    const lab = v.labels || {}, ls = 1.3 * s;
    if (lab.T) out.push(`<text x="${f(L * .42)}" y="${f(1.9 * s)}" text-anchor="middle" font-size="${f(ls)}" fill="var(--muted)">${esc(lab.T)}</text>`);
    if (lab.B) out.push(`<text x="${f(L / 2)}" y="${f(W + 2.3 * s)}" text-anchor="middle" font-size="${f(ls)}" fill="var(--muted)">${esc(lab.B)}</text>`);
    if (lab.L) out.push(`<text x="${f(1.8 * s)}" y="${f(W / 2)}" text-anchor="middle" font-size="${f(ls)}" fill="var(--muted)" transform="rotate(-90 ${f(1.8 * s)} ${f(W / 2)})">${esc(lab.L)}</text>`);
    if (lab.R) out.push(`<text x="${f(L - 1.2 * s)}" y="${f(W / 2)}" text-anchor="middle" font-size="${f(ls)}" fill="var(--muted)" transform="rotate(-90 ${f(L - 1.2 * s)} ${f(W / 2)})">${esc(lab.R)}</text>`);
    const px = Math.max(260, Math.min(1100, vbW * 7.5));
    return `<svg viewBox="${f(-m)} ${f(-m)} ${f(vbW)} ${f(vbH)}" style="max-width:${Math.round(px)}px" role="img" aria-label="Plano de ${esc(p.name)}">${out.join('')}</svg>`;
  }

  function holeTable(p, v) {
    const rows = p.holes.map(h => {
      const n = h.xs.length * h.ys.length;
      return `<tr><td><span class="lg">${legendSvg(h.k)}</span>${SYM[h.k][0]}</td><td class="mono">${h.xs.map(f).join(', ')}</td><td class="mono">${h.ys.map(f).join(', ')}</td><td class="num">${n}</td><td>${SYM[h.k][1]}${h.note ? ' · ' + esc(h.note) : ''}</td></tr>`;
    });
    (p.slides || []).forEach(sl => {
      let a = f(sl.x0) + ' a ' + f(sl.x1), b = f(sl.y);
      if (v.slidesAxis === 'x') [a, b] = [b, a];
      rows.push(`<tr><td><span class="lg">${legendSvg('sl')}</span>Eje de corredera</td><td class="mono">${a}</td><td class="mono">${b}</td><td class="num">—</td><td>${esc(sl.note || '')}</td></tr>`);
    });
    if (!rows.length) return '';
    return `<div class="tbl"><table><thead><tr><th>Perforación</th><th>${esc(v.xlabel)}</th><th>${esc(v.ylabel)}</th><th class="num">Cant.</th><th>Broca y notas</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  }

  // ---------- elevación frontal para los pasos ----------
  function elevSvg(model, done, add) {
    const Hh = 243;
    const isOn = k => add.includes(k) || done.includes(k);
    const cls = k => add.includes(k) ? 'new' : 'done';
    const out = ['<rect x="-6" y="-6" width="120" height="257" fill="var(--paper)"/>', `<path d="M-6 ${Hh}H114" stroke="var(--muted)" stroke-width=".6"/>`];
    const keyOf = e => e.k.startsWith('FD_') || e.k.startsWith('FF_') ? e.k : e.k;
    const layers = [
      e => e.back, e => e.ghost, e => !e.back && !e.ghost && !e.front && !e.box && !e.slide, e => e.slide, e => e.box, e => e.front,
    ];
    layers.forEach(test => model.elev.filter(test).forEach(e => {
      const k = keyOf(e);
      if (!isOn(k)) return;
      const c = cls(k);
      let x = e.x0, w = e.x1 - e.x0, y = Hh - e.y1, h = e.y1 - e.y0;
      if (e.slide) { out.push(`<path d="M${f(e.x0)} ${f(Hh - e.y0)}H${f(e.x1)}" stroke="${c === 'new' ? 'var(--new)' : 'var(--c-slide)'}" stroke-width="1" stroke-dasharray="3 2"/>`); return; }
      if (e.back) { out.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c === 'new' ? 'var(--new-soft)' : 'var(--back)'}"/>`); return; }
      if (e.front || e.box || e.ghost) {
        const fill = c === 'new' ? 'var(--new-soft)' : (e.box ? 'var(--box)' : e.ghost ? 'var(--back)' : 'var(--front)');
        out.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" stroke="${c === 'new' ? 'var(--new)' : 'var(--line-strong)'}" stroke-width=".45"${e.ghost ? ' stroke-dasharray="2 1"' : ''}/>`);
        return;
      }
      if (w < 2.6) { x -= (2.6 - w) / 2; w = 2.6; }
      if (h < 2.6) { y -= (2.6 - h) / 2; h = 2.6; }
      out.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c === 'new' ? 'var(--new)' : 'var(--done)'}"/>`);
    }));
    if (add.includes('WALL')) out.push(`<path d="M20 ${Hh - 238}v-4h-8M88 ${Hh - 238}v-4h8" stroke="var(--new)" stroke-width="1.6" fill="none"/>`);
    return `<svg viewBox="-6 -6 120 257" class="elev" role="img" aria-label="Vista frontal del mueble en este paso">${out.join('')}</svg>`;
  }

  // ---------- diagramas de herrajes ----------
  function hingeDiagram() {
    return `<svg viewBox="-34 -10 152 114" class="diag" role="img" aria-label="Corte en planta de la bisagra, medidas en mm">
<rect x="-30" y="0" width="30" height="60" fill="var(--wall)"/><text x="-15" y="32" text-anchor="middle" font-size="5" fill="var(--muted)">muro</text>
<rect x="0" y="0" width="16" height="60" fill="var(--done)"/><text x="8" y="-3" text-anchor="middle" font-size="4.5" fill="var(--muted)">costado</text>
<rect x="2" y="60" width="110" height="16" fill="var(--front)" stroke="var(--line-strong)" stroke-width=".6"/><text x="110" y="70.5" text-anchor="end" font-size="4.5" fill="var(--muted)">puerta 16 mm</text>
<rect x="6" y="60" width="35" height="13" fill="var(--c-cup-soft)" stroke="var(--c-cup)" stroke-width=".8"/>
<rect x="16" y="3" width="9" height="40" fill="var(--c-slide)"/>
<path d="M22 30V56L26 63" stroke="var(--fg)" stroke-width="3" fill="none" stroke-linecap="round"/>
<text x="29" y="22" font-size="4.5" fill="var(--fg)">base de 0 mm</text><text x="45" y="56" font-size="4.5" fill="var(--c-cup)">cazoleta Ø35 × 13</text>
<path d="M2 84H23.5M2 81v6M23.5 81v6" stroke="var(--c-dim)" stroke-width=".6"/><text x="12.75" y="93" text-anchor="middle" font-size="4.5" fill="var(--c-dim)" font-family="var(--f-mono)">21.5</text>
<path d="M-6 23V60M-9 23h6M-9 60h6" stroke="var(--c-dim)" stroke-width=".6"/><text x="-10" y="41.5" text-anchor="middle" font-size="4.5" fill="var(--c-dim)" font-family="var(--f-mono)" transform="rotate(-90 -10 41.5)">37</text>
<text x="4" y="100" font-size="4" fill="var(--c-dim)" font-family="var(--f-mono)">2 mm de orilla libre</text>
<text x="60" y="-3" font-size="4" fill="var(--muted)">interior del mueble →</text></svg>`;
  }
  function slideDiagram() {
    return `<svg viewBox="-24 0 420 160" class="diag" role="img" aria-label="Colocación de la corredera en el casco">
<rect x="0" y="0" width="385" height="140" fill="var(--done)" opacity=".35"/><text x="380" y="12" text-anchor="end" font-size="9" fill="var(--muted)">costado o división, vista interior</text>
<rect x="3" y="58" width="350" height="45" rx="4" fill="var(--c-slide)" opacity=".85"/><path d="M3 80.5H353" stroke="var(--paper)" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="178" y="76" text-anchor="middle" font-size="9" fill="var(--paper)" font-weight="600">miembro del casco · corredera 35 cm</text>
<rect x="-16" y="40" width="16" height="90" fill="var(--front)" stroke="var(--line-strong)"/><text x="-8" y="150" text-anchor="middle" font-size="8.5" fill="var(--muted)">frente</text>
<path d="M0 30H3M0 26v8M3 26v8" stroke="var(--c-dim)" stroke-width="1"/><text x="8" y="33" font-size="9" fill="var(--c-dim)" font-family="var(--f-mono)">3 mm hacia atrás del canto</text>
<path d="M370 80.5V140" stroke="var(--c-dim)" stroke-width="1"/><text x="366" y="118" text-anchor="end" font-size="9" fill="var(--c-dim)" font-family="var(--f-mono)">eje = línea a lápiz</text></svg>`;
  }
  function boxDiagram() {
    const W = 200, D = 110, t = 6, o = [];
    o.push(`<rect x="0" y="0" width="${W}" height="${D}" fill="var(--box)" opacity=".5"/>`);
    o.push(`<rect x="0" y="0" width="${t}" height="${D}" fill="var(--done)"/><rect x="${W - t}" y="0" width="${t}" height="${D}" fill="var(--done)"/>`);
    o.push(`<rect x="${t}" y="${D - t}" width="${W - 2 * t}" height="${t}" fill="var(--done)"/><rect x="${t}" y="0" width="${W - 2 * t}" height="${t}" fill="var(--done)"/>`);
    o.push(`<rect x="-8" y="${D}" width="${W + 16}" height="8" fill="var(--front)" stroke="var(--line-strong)"/>`);
    o.push(`<rect x="-6" y="10" width="5" height="${D - 14}" fill="var(--c-slide)" opacity=".85"/><rect x="${W + 1}" y="10" width="5" height="${D - 14}" fill="var(--c-slide)" opacity=".85"/>`);
    [3, W - 3].forEach(x => [3, D - 3].forEach(y => o.push(`<path d="M${x - 3} ${y - 3}l6 6m0 -6l-6 6" stroke="var(--fg)" stroke-width="1"/>`)));
    o.push(`<text x="${W / 2}" y="${D / 2}" text-anchor="middle" font-size="9" fill="var(--muted)">fondo debajo, del mismo tamaño que la caja</text>`);
    o.push(`<text x="${W / 2}" y="${D + 22}" text-anchor="middle" font-size="9" fill="var(--muted)">frente exterior (16 mm)</text>`);
    o.push(`<text x="${W / 2}" y="${D - 12}" text-anchor="middle" font-size="8" fill="var(--fg)">frente interior</text><text x="${W / 2}" y="17" text-anchor="middle" font-size="8" fill="var(--fg)">trasero interior</text>`);
    o.push(`<text x="-10" y="${D / 2}" text-anchor="middle" font-size="8" fill="var(--c-slide)" transform="rotate(-90 -10 ${D / 2})">corredera</text><text x="${W + 16}" y="${D / 2}" text-anchor="middle" font-size="8" fill="var(--fg)" transform="rotate(90 ${W + 16} ${D / 2})">lateral</text>`);
    return `<svg viewBox="-22 -6 ${W + 46} ${D + 34}" class="diag" role="img" aria-label="Planta de la caja del cajón">${o.join('')}</svg>`;
  }

  // ---------- vista: despiece ----------
  const SHEET = { w: 244, h: 122, trim: 1, kerf: 0.4 };
  function cantoText(p) { const L = p.cantos.filter(c => c === 'L').length, A = p.cantos.filter(c => c === 'A').length; return [L ? L + 'L' : '', A ? A + 'A' : ''].filter(Boolean).join(' + ') || '—'; }
  function colorFor(p) { if (p.opc || p.grupo.startsWith('Base')) return 'var(--piece-opt)'; if (p.grupo === 'Frentes') return 'var(--piece-front)'; if (p.grupo === 'Cajones') return 'var(--piece-box)'; return 'var(--piece)'; }

  function despieceHtml(model) {
    const P = model.pieces;
    const byId = Object.fromEntries(P.map(p => [p.id, p]));
    const sheets = [];
    [16, 12].forEach(mm => {
      const items = P.filter(p => p.mm === mm);
      if (items.length) global.packSheets(items, SHEET).forEach((s, i) => sheets.push({ mm, i: i + 1, rs: s }));
    });
    const n16 = sheets.filter(s => s.mm === 16).length, n12 = sheets.filter(s => s.mm === 12).length;
    const count = P.reduce((a, p) => a + p.qty, 0);
    const len = (p) => p.cantos.reduce((a, c) => a + (c === 'L' ? p.L : p.W), 0) * p.qty / 100;
    const cF = Math.ceil(P.filter(p => p.grupo === 'Frentes').reduce((a, p) => a + len(p), 0) * 1.1);
    const cR = Math.ceil(P.filter(p => p.grupo !== 'Frentes').reduce((a, p) => a + len(p), 0) * 1.1);
    let rows = '', g = '';
    P.forEach(p => {
      if (p.grupo !== g) { g = p.grupo; rows += `<tr class="grp"><td colspan="7">${esc(g)}</td></tr>`; }
      rows += `<tr><td class="id">${p.id}</td><td>${esc(p.name)}</td><td class="num">${p.mm}</td><td class="num">${f(p.L)}</td><td class="num">${f(p.W)}</td><td class="num">${p.qty}</td><td class="cantos">${cantoText(p)}</td></tr>`;
    });
    const sheetSvg = sheets.map(sh => {
      const used = sh.rs.reduce((a, r) => a + r.w * r.h, 0) / (SHEET.w * SHEET.h) * 100;
      const rects = sh.rs.map(r => {
        const p = byId[r.id], fs = Math.max(3.2, Math.min(6, Math.min(r.w, r.h) / 3.2));
        const lab = r.w >= 10 && r.h >= 5.5, dim = r.w >= 24 && r.h >= 11;
        return `<g><rect x="${f(r.x)}" y="${f(r.y)}" width="${f(r.w)}" height="${f(r.h)}" fill="${colorFor(p)}" stroke="var(--fg)" stroke-width=".35"/>` +
          (lab ? `<text x="${f(r.x + r.w / 2)}" y="${f(r.y + r.h / 2 + (dim ? -1 : fs * .35))}" text-anchor="middle" font-family="var(--f-mono)" font-weight="600" font-size="${f(fs)}" fill="var(--fg)">${r.id}</text>` : '') +
          (dim ? `<text x="${f(r.x + r.w / 2)}" y="${f(r.y + r.h / 2 + fs * .9)}" text-anchor="middle" font-family="var(--f-mono)" font-size="${f(fs * .75)}" fill="var(--muted)">${f(r.w)}×${f(r.h)}</text>` : '') + '</g>';
      }).join('');
      return `<div class="sheet"><h3>Hoja ${sh.i} de ${sh.mm} mm<span>${Math.round(used)}% aprovechado</span></h3><svg viewBox="-1 -1 ${SHEET.w + 2} ${SHEET.h + 2}" role="img" aria-label="Acomodo de la hoja ${sh.i} de ${sh.mm} mm"><rect x="0" y="0" width="${SHEET.w}" height="${SHEET.h}" fill="var(--waste)" stroke="var(--muted)" stroke-width=".5"/>${rects}</svg></div>`;
    }).join('');
    const hw = model.hardware.map(([q, t]) => `<li><span class="q">${esc(q)}</span> ${esc(t)}</li>`).join('');
    const heights = model.heights.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('');
    return `
<div class="stats">
  <div class="stat"><div class="n">${n16}</div><div class="l">hojas de 16 mm</div></div>
  <div class="stat"><div class="n">${n12}</div><div class="l">hoja${n12 > 1 ? 's' : ''} de 12 mm</div></div>
  <div class="stat"><div class="n">${count}</div><div class="l">piezas</div></div>
  <div class="stat"><div class="n">${cF} m</div><div class="l">canto de 1 mm para frentes</div></div>
  <div class="stat"><div class="n">${cR} m</div><div class="l">canto de 0.45 mm para el resto</div></div>
</div>
<section class="card">
  <h2>Lista de cortes</h2>
  <div class="tbl"><table class="cuts"><thead><tr><th>Clave</th><th>Pieza</th><th class="num">mm</th><th class="num">Largo</th><th class="num">Ancho</th><th class="num">Cant.</th><th>Canto</th></tr></thead><tbody>${rows}</tbody></table></div>
  <p class="note">Medidas terminadas en cm, con el canto incluido. Canto: L = un lado largo, A = un lado corto. La trasera es de fibracel blanco de 3 mm (108 × 238) y va aparte.</p>
</section>
<section class="card">
  <div class="bar"><h2>Acomodo en hojas de 122 × 244</h2>
  <div class="legend-inline"><span><i class="sw" style="background:var(--piece)"></i>Casco</span><span><i class="sw" style="background:var(--piece-front)"></i>Frentes</span><span><i class="sw" style="background:var(--piece-box)"></i>Cajones</span><span><i class="sw" style="background:var(--piece-opt)"></i>Base de carga</span></div></div>
  <div class="sheets">${sheetSvg}</div>
  <p class="note">Se consideran 1 cm de refilado por orilla y 4 mm de disco. Con hojas de otro tamaño el acomodo cambia.</p>
</section>
<div class="two">
  <section class="card"><h2>Alturas de armado</h2><ul class="pos">${heights}</ul></section>
  <section class="card"><h2>Herrajes y otros materiales</h2><ul class="hw">${hw}</ul></section>
</div>`;
  }

  // ---------- vista: manual ----------
  function manualHtml(model) {
    const legend = Object.entries(SYM).map(([k, v]) => `<li><span class="lg">${legendSvg(k)}</span><b>${v[0]}</b><span>${v[1]}</span></li>`).join('');
    const drilled = model.pieces.filter(p => p.holes.length || (p.slides && p.slides.length));
    const plain = model.pieces.filter(p => !(p.holes.length || (p.slides && p.slides.length)));
    const cards = drilled.map(p => {
      const v = pieceView(p);
      return `<article class="piece" id="pz-${p.id}"><header><span class="pid">${p.id}</span><h3>${esc(p.name)}${p.qty > 1 ? ' (×' + p.qty + ')' : ''}</h3><span class="size">${f(p.L)} × ${f(p.W)} cm · ${p.mm} mm</span></header>
<p>${esc(v.intro)}</p><div class="draw">${pieceSvg(p, v)}</div>${holeTable(p, v)}</article>`;
    }).join('');
    const toc = drilled.map(p => `<a href="#pz-${p.id}">${p.id}</a>`).join('');
    const steps = model.steps.map((s, i) => `<li class="step"><div class="sv">${elevSvg(model, s.done, s.add)}</div><div class="st"><span class="n">${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join('');
    const ys = model.slideYs.map(f).join(', ');
    const dividers = model.pieces.filter(p => p.kind === 'V' && !p.names.every(n => n.startsWith('Costado')) && p.slides.length);
    const divTxt = dividers.length ? `<li>En ${dividers.map(d => 'la ' + d.name.toLowerCase()).join(' y ')}, los ejes se miden desde su orilla de abajo: ${dividers.map(d => d.slides.map(s => f(s.y)).join(', ')).join(' / ')} cm.${dividers.some(d => d.slides.some(s => s.note.includes('ambas'))) ? ' Como lleva correderas por las dos caras, usa pijas de 3.5 × 13 mm para que no se encuentren.' : ''}</li>` : '';
    const boxes = model.boxes.map(b => `${f(b.boxW)} × 35 × ${f(b.total)} cm (fondo de ${b.fondoMm} mm)`);
    const hasFlaps = model.option.flaps.length;
    const hasSemi = model.hardware.some(h => h[1].includes('semicodo'));
    return `
<section class="sec">
  <h2>Antes de empezar</h2>
  <div class="cols">
    <div class="card"><h3>Herramienta</h3><ul class="plain">
      <li>Taladro con tope de profundidad</li><li>Broca escalonada para confirmat (5 y 7 mm)</li><li>Broca Forstner de 35 mm</li>
      <li>Brocas de 3, 4, 5 y 8 mm, y avellanador</li><li>Escuadra, flexómetro, lápiz y punzón</li><li>Prensas, cola blanca, cinta doble cara y calzas de 2 y 3 mm</li></ul></div>
    <div class="card"><h3>Cómo leer los planos</h3><ul class="plain">
      <li>El punto relleno en una esquina es el origen de las medidas.</li><li>La raya ámbar marca la orilla que lleva canto.</li>
      <li>Las medidas de cada barreno van a su centro.</li><li>Para los pasantes, pon una tabla de sacrificio debajo para no astillar la melamina.</li></ul></div>
  </div>
  <div class="card"><h3>Símbolos</h3><ul class="legend">${legend}</ul></div>
  <p class="callout">Haz primero el canteado. Después perfora todas las piezas antes de armar, porque con el casco armado ya no entra el taladro en las juntas.</p>
</section>
<section class="sec">
  <h2>Perforaciones por pieza</h2>
  <nav class="toc" aria-label="Piezas">${toc}</nav>
  ${cards}
  <p class="note">Estas piezas no se perforan en taller: ${plain.map(p => p.id + ' (' + esc(p.name.toLowerCase()) + ')').join(', ')}. Se fijan con pijas que llegan desde otra pieza o con escuadras en obra.</p>
</section>
<section class="sec">
  <h2>Bisagras</h2>
  <div class="hw2">${hingeDiagram()}<div class="card"><ol class="num">
    <li>Perfora las cazoletas de 35 mm × 13 mm de fondo en la cara interior, con el centro a 21.5 mm del canto, a las alturas de cada plano.</li>
    <li>Mete cada bisagra en su cazoleta a escuadra con el canto y atorníllala con 2 pijas de 3.5 × 16 mm.</li>
    <li>Atornilla las bases de 0 mm en los barrenos a 37 mm del canto frontal.${hasSemi ? ' Las puertas que cubren media división llevan bisagra semicodo; las que cubren el costado, recta.' : ''}</li>
    ${hasFlaps ? '<li>En los abatibles, las bases van en la cara de abajo de la repisa fija y del techo, también a 37 mm del canto frontal.</li>' : ''}
    <li>Engancha el brazo en la base y ajusta los tres tornillos: lateral para dejar 3 mm entre frentes, profundidad para que cierre al ras y altura para alinear.</li>
  </ol></div></div>
</section>
<section class="sec">
  <h2>Correderas</h2>
  <div class="hw2">${slideDiagram()}<div class="card"><ol class="num">
    <li>Separa cada corredera: el miembro ancho va al casco y el angosto a la caja del cajón.</li>
    <li>En el casco, centra el miembro en la línea a lápiz, 3 mm hacia atrás del canto frontal. En los costados los ejes quedan a ${ys} cm del piso.</li>
    ${divTxt}
    <li>En la caja, el miembro va al ras del frente interior, centrado en la línea que marca el plano del lateral.</li>
    <li>Atornilla primero solo los barrenos ovalados con pijas de 3.5 × 16 mm, prueba el cajón y después pon el resto.</li>
  </ol></div></div>
  <p class="note">Usa correderas de balines de extensión total de 35 cm. Para cajas de más de 60 cm de ancho compra correderas reforzadas de 45 kg o más.</p>
</section>
<section class="sec">
  <h2>Armado de cajones</h2>
  <div class="hw2">${boxDiagram()}<div class="card"><ol class="num">
    <li>Pon cola en las puntas del frente y del trasero interiores y colócalos entre los dos laterales.</li>
    <li>Atornilla por las guías de los laterales con pijas de 3.5 × 30 mm, 2 por esquina.</li>
    <li>Pon cola en el canto de abajo de la caja, asienta el fondo y atorníllalo desde abajo por sus guías.</li>
    <li>Antes de que seque la cola, mide las diagonales de la caja: deben dar lo mismo.</li>
    <li>Atornilla los miembros de corredera en los laterales.</li>
  </ol></div></div>
  <p class="note">Medidas por fuera: ${boxes.join('; ')}. Así quedan 12.7 mm libres por lado para cada corredera.</p>
</section>
<section class="sec">
  <h2>Ensamble final</h2>
  <p class="lead">En cada vista frontal, lo azul es lo que se agrega en ese paso y lo gris lo que ya está puesto. Hasta cerrar la trasera se trabaja con el mueble acostado en el piso.</p>
  <ol class="steps">${steps}</ol>
</section>
<section class="sec">
  <h2>Revisión final</h2>
  <div class="card"><ul class="plain">
    <li>Puertas y frentes con 3 mm parejos entre sí, sin rozar.</li><li>Cada cajón cierra completo y no golpea la trasera.</li>
    <li>El mueble no se mueve al jalar un cajón lleno: las escuadras al muro están firmes.</li><li>Todos los confirmat a la vista tienen su tapón.</li>
  </ul></div>
</section>`;
  }

  function csv(model) {
    const rows = [['Clave', 'Grupo', 'Pieza', 'Espesor (mm)', 'Largo (cm)', 'Ancho (cm)', 'Cantidad', 'Canto en largos', 'Canto en anchos']];
    model.pieces.forEach(p => rows.push([p.id, p.grupo, p.name, p.mm, p.L, p.W, p.qty, p.cantos.filter(c => c === 'L').length, p.cantos.filter(c => c === 'A').length]));
    return '﻿' + rows.map(r => r.map(c => /[",;\n]/.test(String(c)) ? '"' + String(c).replace(/"/g, '""') + '"' : c).join(',')).join('\r\n');
  }

  global.Render = { despieceHtml, manualHtml, csv };
})(window);
