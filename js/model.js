/* Generador paramétrico del mueble del pasillo.
   Unidades: cm. Origen: esquina inferior izquierda del frente del mueble (vista de frente).
   x hacia la derecha, y hacia arriba, profundidad z desde el canto frontal hacia atrás. */
(function (global) {
  'use strict';

  const T = 1.6;            // melamina de 16 mm
  const W = 108, H = 238;   // cuerpo
  const DP = 38.5;          // profundidad de tableros (más 3 mm de trasera = 38.8)
  const E3 = [5, 19.25, 33.5];
  const ALT = [9, 29];
  const r1 = n => Math.round(n * 10) / 10;
  const r2 = n => Math.round(n * 100) / 100;

  // Filas de cajón (iguales en todas las opciones)
  const ROWS = [
    { f: [8.2, 31.8], big: true, bot: 10.2 },
    { f: [32.1, 55.7], big: true, bot: 34.1 },
    { f: [56.0, 71.9], big: false, bot: 58.0 },
    { f: [72.2, 88.1], big: false, bot: 74.2 },
  ];

  const ALTILLO_DOOR = { y0: 147.4, y1: 237.8, hp: [10, 40, 80.4], handle: 'low' };
  const PINS_ALTILLO = Array.from({ length: 8 }, (_, i) => r1(196 + 3.2 * i));

  const OPTIONS = {
    A: {
      key: 'A', name: 'Columna de servicio',
      summary: 'Columna angosta para el burro a la izquierda, cuatro cajones de 85 cm y altillo con dos puertas.',
      V: [{ k: 'DC', name: 'División de la columna', x0: 19.6, y0: 9.6, y1: 146.4 }],
      H: [
        { k: 'CU', name: 'Cubierta del nicho', x0: 21.2, x1: 106.4, y0: 88.4, visible: true },
        { k: 'PA', name: 'Piso del altillo', x0: 1.6, x1: 106.4, y0: 146.4, faldon: true },
      ],
      adj: [{ name: 'Entrepaño del altillo', x0: 1.6, x1: 106.4, y: 199.2, pins: PINS_ALTILLO }],
      drawers: [{ x0: 21.2, x1: 106.4, fx0: 20.6, fx1: 107.8, rows: [0, 1, 2, 3] }],
      doors: [
        Object.assign({ name: 'Puerta del altillo, izquierda', x0: 0.2, x1: 53.8, hinge: 'L' }, ALTILLO_DOOR),
        Object.assign({ name: 'Puerta del altillo, derecha', x0: 54.1, x1: 107.7, hinge: 'R' }, ALTILLO_DOOR),
        { name: 'Puerta de la columna', x0: 0.2, x1: 20.2, y0: 8.2, y1: 147.0, hinge: 'L', handle: 'mid' },
      ],
      flaps: [],
      nicho: { x0: 21.2, x1: 106.4 },
      column: 'Burro de planchar y mesa plegable',
    },
    B: {
      key: 'B', name: 'Alacena alta',
      summary: 'Columna de piso a techo a la derecha (30 cm libres) para burro, mesa y limpieza; cajones de 73 cm.',
      V: [{ k: 'DT', name: 'División de la alacena', x0: 74.8, y0: 9.6, y1: 236.4 }],
      H: [
        { k: 'CU', name: 'Cubierta del nicho', x0: 1.6, x1: 74.8, y0: 88.4, visible: true },
        { k: 'PA', name: 'Piso del altillo', x0: 1.6, x1: 74.8, y0: 146.4, faldon: true },
        { k: 'R1', name: 'Repisa fija baja de la alacena', x0: 76.4, x1: 106.4, y0: 146.4 },
        { k: 'R2', name: 'Repisa fija alta de la alacena', x0: 76.4, x1: 106.4, y0: 192 },
      ],
      adj: [{ name: 'Entrepaño del altillo', x0: 1.6, x1: 74.8, y: 199.2, pins: PINS_ALTILLO }],
      drawers: [{ x0: 1.6, x1: 74.8, fx0: 0.2, fx1: 75.4, rows: [0, 1, 2, 3] }],
      doors: [
        Object.assign({ name: 'Puerta del altillo, izquierda', x0: 0.2, x1: 37.6, hinge: 'L' }, ALTILLO_DOOR),
        Object.assign({ name: 'Puerta del altillo, derecha', x0: 37.9, x1: 75.3, hinge: 'R' }, ALTILLO_DOOR),
        { name: 'Puerta de la alacena', x0: 75.8, x1: 107.8, y0: 8.2, y1: 237.8, hinge: 'R', handle: 'mid' },
      ],
      flaps: [],
      nicho: { x0: 1.6, x1: 74.8 },
      column: 'Burro, mesa plegable, escoba y trapeador',
    },
    C: {
      key: 'C', name: 'Gabinete y abatibles',
      summary: 'Gabinete y cajonera abajo, columna para el burro a la derecha y altillo con abatibles hacia arriba.',
      V: [
        { k: 'DC', name: 'División de la columna', x0: 86.8, y0: 9.6, y1: 146.4 },
        { k: 'DG', name: 'División del gabinete', x0: 43.4, y0: 9.6, y1: 88.4 },
      ],
      H: [
        { k: 'CU', name: 'Cubierta del nicho', x0: 1.6, x1: 86.8, y0: 88.4, visible: true },
        { k: 'PA', name: 'Piso del altillo', x0: 1.6, x1: 106.4, y0: 146.4, faldon: true },
        { k: 'RF', name: 'Repisa fija del altillo', x0: 1.6, x1: 106.4, y0: 192 },
      ],
      adj: [{ name: 'Entrepaño del gabinete', x0: 1.6, x1: 43.4, y: 48.0, pins: [28.8, 32, 35.2, 48, 51.2, 54.4, 57.6] }],
      drawers: [{ x0: 45.0, x1: 86.8, fx0: 44.3, fx1: 87.4, rows: [0, 1, 2, 3] }],
      doors: [
        { name: 'Puerta del gabinete', x0: 0.2, x1: 44.0, y0: 8.2, y1: 88.1, hinge: 'L', handle: 'high' },
        { name: 'Puerta de la columna', x0: 87.8, x1: 107.8, y0: 8.2, y1: 147.0, hinge: 'R', handle: 'mid' },
      ],
      flaps: [
        { name: 'Abatible inferior', x0: 0.2, x1: 107.8, y0: 147.4, y1: 192.6, host: 'RF' },
        { name: 'Abatible superior', x0: 0.2, x1: 107.8, y0: 193.0, y1: 237.8, host: 'TE' },
      ],
      nicho: { x0: 1.6, x1: 86.8 },
      column: 'Burro de planchar y mesa plegable',
      escuadrasGabinete: true,
    },
    D: {
      key: 'D', name: 'Cajonera completa',
      summary: 'Sin columna. Dos cajones grandes abajo, dos cajoneras de dos cajones encima y altillo con dos puertas.',
      V: [{ k: 'DK', name: 'División de cajoneras', x0: 53.2, y0: 56.6, y1: 88.4 }],
      H: [
        { k: 'RE', name: 'Repisa fija sobre cajones grandes', x0: 1.6, x1: 106.4, y0: 55.0 },
        { k: 'CU', name: 'Cubierta del nicho', x0: 1.6, x1: 106.4, y0: 88.4, visible: true },
        { k: 'PA', name: 'Piso del altillo', x0: 1.6, x1: 106.4, y0: 146.4, faldon: true },
      ],
      adj: [{ name: 'Entrepaño del altillo', x0: 1.6, x1: 106.4, y: 199.2, pins: PINS_ALTILLO }],
      drawers: [
        { x0: 1.6, x1: 106.4, fx0: 0.2, fx1: 107.8, rows: [0, 1] },
        { x0: 1.6, x1: 53.2, fx0: 0.2, fx1: 53.8, rows: [2, 3] },
        { x0: 54.8, x1: 106.4, fx0: 54.1, fx1: 107.7, rows: [2, 3] },
      ],
      doors: [
        Object.assign({ name: 'Puerta del altillo, izquierda', x0: 0.2, x1: 53.8, hinge: 'L' }, ALTILLO_DOOR),
        Object.assign({ name: 'Puerta del altillo, derecha', x0: 54.1, x1: 107.7, hinge: 'R' }, ALTILLO_DOOR),
      ],
      flaps: [],
      nicho: { x0: 1.6, x1: 106.4 },
    },
    E: {
      key: 'E', name: 'Cajonera y abatibles',
      summary: 'Sin columna. La cajonera de D con el altillo de abatibles hacia arriba.',
      V: [{ k: 'DK', name: 'División de cajoneras', x0: 53.2, y0: 56.6, y1: 88.4 }],
      H: [
        { k: 'RE', name: 'Repisa fija sobre cajones grandes', x0: 1.6, x1: 106.4, y0: 55.0 },
        { k: 'CU', name: 'Cubierta del nicho', x0: 1.6, x1: 106.4, y0: 88.4, visible: true },
        { k: 'PA', name: 'Piso del altillo', x0: 1.6, x1: 106.4, y0: 146.4, faldon: true },
        { k: 'RF', name: 'Repisa fija del altillo', x0: 1.6, x1: 106.4, y0: 192 },
      ],
      adj: [],
      drawers: [
        { x0: 1.6, x1: 106.4, fx0: 0.2, fx1: 107.8, rows: [0, 1] },
        { x0: 1.6, x1: 53.2, fx0: 0.2, fx1: 53.8, rows: [2, 3] },
        { x0: 54.8, x1: 106.4, fx0: 54.1, fx1: 107.7, rows: [2, 3] },
      ],
      doors: [],
      flaps: [
        { name: 'Abatible inferior', x0: 0.2, x1: 107.8, y0: 147.4, y1: 192.6, host: 'RF' },
        { name: 'Abatible superior', x0: 0.2, x1: 107.8, y0: 193.0, y1: 237.8, host: 'TE' },
      ],
      nicho: { x0: 1.6, x1: 106.4 },
    },
    F: {
      key: 'F', name: 'Cajonera y cuatro puertas',
      summary: 'Sin columna. La cajonera de D y el altillo en dos niveles con cuatro puertas.',
      V: [{ k: 'DK', name: 'División de cajoneras', x0: 53.2, y0: 56.6, y1: 88.4 }],
      H: [
        { k: 'RE', name: 'Repisa fija sobre cajones grandes', x0: 1.6, x1: 106.4, y0: 55.0 },
        { k: 'CU', name: 'Cubierta del nicho', x0: 1.6, x1: 106.4, y0: 88.4, visible: true },
        { k: 'PA', name: 'Piso del altillo', x0: 1.6, x1: 106.4, y0: 146.4, faldon: true },
        { k: 'RF', name: 'Repisa fija del altillo', x0: 1.6, x1: 106.4, y0: 192 },
      ],
      adj: [],
      drawers: [
        { x0: 1.6, x1: 106.4, fx0: 0.2, fx1: 107.8, rows: [0, 1] },
        { x0: 1.6, x1: 53.2, fx0: 0.2, fx1: 53.8, rows: [2, 3] },
        { x0: 54.8, x1: 106.4, fx0: 54.1, fx1: 107.7, rows: [2, 3] },
      ],
      doors: [
        { name: 'Puerta baja del altillo, izquierda', x0: 0.2, x1: 53.8, y0: 147.4, y1: 192.6, hinge: 'L', handle: 'low' },
        { name: 'Puerta baja del altillo, derecha', x0: 54.1, x1: 107.7, y0: 147.4, y1: 192.6, hinge: 'R', handle: 'low' },
        { name: 'Puerta alta del altillo, izquierda', x0: 0.2, x1: 53.8, y0: 193.0, y1: 237.8, hinge: 'L', handle: 'low' },
        { name: 'Puerta alta del altillo, derecha', x0: 54.1, x1: 107.7, y0: 193.0, y1: 237.8, hinge: 'R', handle: 'low' },
      ],
      flaps: [],
      nicho: { x0: 1.6, x1: 106.4 },
    },
  };

  function hingeCount(h) { return h <= 90 ? 2 : h <= 150 ? 3 : h <= 200 ? 4 : 5; }

  function build(key, opts) {
    const o = OPTIONS[key];
    const withCharge = !!(opts && opts.charge);
    // ---------- tableros del casco ----------
    const V = [
      { k: 'CL', name: 'Costado izquierdo', x0: 0, y0: 0, y1: H, costado: true },
      { k: 'CR', name: 'Costado derecho', x0: W - T, y0: 0, y1: H, costado: true },
      ...o.V.map(v => Object.assign({}, v)),
    ];
    V.forEach(v => { v.x1 = r1(v.x0 + T); v.L = r1(v.y1 - v.y0); v.holes = []; v.slides = []; v.faceJoints = []; v.notes = []; });
    const Hs = [
      { k: 'PI', name: 'Piso', x0: T, x1: W - T, y0: 8 },
      ...o.H.map(h => Object.assign({}, h)),
      { k: 'TE', name: 'Techo', x0: T, x1: W - T, y0: H - T },
    ];
    Hs.forEach(h => { h.y1 = r1(h.y0 + T); h.L = r1(h.x1 - h.x0); h.holes = []; h.notes = []; });
    const byK = k => V.find(v => v.k === k) || Hs.find(h => h.k === k);
    const near = (a, b) => Math.abs(a - b) < 0.05;
    const joints = []; // para los pasos: {a,b}

    function addHole(p, h) { p.holes.push(h); }

    // H extremos contra caras de V
    Hs.forEach(h => {
      [['L', h.x0], ['R', h.x1]].forEach(([end, x]) => {
        const v = V.find(v => (end === 'L' ? near(v.x1, x) : near(v.x0, x)) && v.y0 <= h.y0 + 0.05 && v.y1 >= h.y1 - 0.05);
        if (!v) return;
        const yc = r1(h.y0 + T / 2);
        const side = end === 'L' ? 'R' : 'L'; // cara de V que recibe
        const clash = v.faceJoints.some(j => j.side !== side && Math.abs(j.y - yc) < 2);
        const depths = clash ? ALT : E3;
        v.faceJoints.push({ y: yc, side });
        addHole(v, { k: 'cf', xs: [r2(yc - v.y0)], ys: depths, note: h.name + (v.costado ? '' : (side === 'L' ? ', entra por la cara izquierda' : ', entra por la cara derecha')) });
        addHole(h, { k: 'ce', xs: [end === 'L' ? 0 : h.L], ys: depths, edge: end, d: 5 });
        joints.push({ a: h.k, b: v.k });
      });
    });
    // V (divisiones) apoyadas en H
    V.filter(v => !v.costado).forEach(v => {
      const vc = r1(v.x0 + T / 2);
      const below = Hs.find(h => near(h.y1, v.y0) && h.x0 <= v.x0 + 0.05 && h.x1 >= v.x1 - 0.05);
      const above = Hs.find(h => near(h.y0, v.y1) && h.x0 <= v.x0 + 0.05 && h.x1 >= v.x1 - 0.05);
      if (below) {
        if (below.k === 'PI' || below.visible) {
          addHole(below, { k: 'df', xs: [r2(vc - below.x0)], ys: E3, note: 'Cara de arriba, para ' + v.name.toLowerCase() });
          addHole(v, { k: 'de', xs: [0], ys: E3, edge: 'L', d: 2, note: 'Canto de abajo' });
          v.bottomDowel = true;
        } else {
          addHole(below, { k: 'cf', xs: [r2(vc - below.x0)], ys: E3, note: 'Desde abajo, para ' + v.name.toLowerCase() });
          addHole(v, { k: 'ce', xs: [0], ys: E3, edge: 'L', d: 5, note: 'Canto de abajo' });
        }
        joints.push({ a: v.k, b: below.k });
      }
      if (above) {
        if (above.visible) {
          addHole(above, { k: 'df', xs: [r2(vc - above.x0)], ys: E3, note: 'Cara de abajo, para ' + v.name.toLowerCase() });
          addHole(v, { k: 'de', xs: [v.L], ys: E3, edge: 'R', d: 2, note: 'Canto de arriba' });
          v.topDowel = true;
        } else {
          addHole(above, { k: 'cf', xs: [r2(vc - above.x0)], ys: E3, note: 'Desde arriba, para ' + v.name.toLowerCase() });
          addHole(v, { k: 'ce', xs: [v.L], ys: E3, edge: 'R', d: 5, note: 'Canto de arriba' });
        }
        joints.push({ a: v.k, b: above.k });
      }
    });
    // Zoclos
    const CL = byK('CL'), CR = byK('CR'), PI = byK('PI');
    [CL, CR].forEach(c => {
      addHole(c, { k: 'cf', xs: [2, 6], ys: [4.8], note: 'Zoclo frontal' });
      addHole(c, { k: 'cf', xs: [2, 6], ys: [37.7], note: 'Zoclo trasero' });
    });
    {
      const avoid = V.filter(v => !v.costado && near(v.y0, PI.y1)).map(v => v.x0 + T / 2 - PI.x0);
      let xs = [8, r1(PI.L * 0.35), r1(PI.L * 0.65), r1(PI.L - 8)].map(x => avoid.some(a => Math.abs(a - x) < 4) ? r1(x + 6) : x);
      addHole(PI, { k: 'pl', xs, ys: [4.8, 37.7], note: 'Pasante y avellanada, pija de 4 × 40 mm hacia los zoclos' });
    }
    // Faldones
    const extra = []; // piezas sueltas de casco
    Hs.filter(h => h.faldon).forEach(h => {
      const xs = spread(6, h.L - 6, h.L > 80 ? 5 : 3);
      addHole(h, { k: 'pl', xs, ys: [0.8], note: 'Pasante y avellanada, pija de 4 × 40 mm hacia el faldón' });
      extra.push({ grupo: 'Casco', name: 'Faldón bajo ' + h.name.toLowerCase(), mm: 16, L: h.L, W: 6, cantos: ['L'], holes: [], slides: [], kind: 'plain', elev: { k: 'FA_' + h.k, x0: h.x0, x1: h.x1, y0: h.y0 - 6, y1: h.y0 } });
    });

    // ---------- entrepaños ajustables ----------
    const adjPieces = [];
    o.adj.forEach((a, i) => {
      const left = V.find(v => near(v.x1, a.x0)), right = V.find(v => near(v.x0, a.x1));
      [left, right].forEach(v => {
        if (!v) return;
        addHole(v, { k: 'pin', xs: a.pins.map(p => r2(p - v.y0)), ys: [6, 32.5], note: a.name });
      });
      const Lw = r1(a.x1 - a.x0 - 0.2);
      const fald = Lw > 80;
      const piece = { grupo: 'Casco', name: a.name + ' (ajustable)', mm: 16, L: Lw, W: 36.5, cantos: ['L'], holes: [], slides: [], kind: 'H',
        elev: { k: 'AJ' + i, x0: a.x0 + 0.1, x1: a.x1 - 0.1, y0: a.y, y1: a.y + T }, adj: a };
      if (fald) {
        piece.holes.push({ k: 'pl', xs: spread(6, Lw - 6, 5), ys: [0.8], note: 'Pasante y avellanada, pija de 4 × 40 mm hacia el faldón' });
        extra.push({ grupo: 'Casco', name: 'Faldón bajo ' + a.name.toLowerCase(), mm: 16, L: Lw, W: 6, cantos: ['L'], holes: [], slides: [], kind: 'plain', elev: { k: 'FAJ' + i, x0: a.x0 + 0.1, x1: a.x1 - 0.1, y0: a.y - 6, y1: a.y } });
      }
      adjPieces.push(piece);
    });

    // ---------- puertas ----------
    const fronts = [];
    const hw = { recta: 0, semicodo: 0, handles: {}, pistones: 0, slidesStd: 0, slidesHeavy: 0, pins: 0 };
    o.doors.forEach(d => {
      const w = r1(d.x1 - d.x0), h = r1(d.y1 - d.y0);
      const n = hingeCount(h);
      const hp = d.hp || (n === 2 ? [10, r1(h - 10)] : spread(10, r1(h - 10), n));
      const vx = d.hinge === 'L' ? d.x0 : d.x1;
      // tablero donde se atornillan las bases
      const v = d.hinge === 'L'
        ? V.filter(v => v.x0 <= vx + 1 && v.x1 >= vx - 1.7).sort((a, b) => a.x0 - b.x0)[0] || CL
        : V.filter(v => v.x1 >= vx - 1 && v.x0 <= vx + 1.7).sort((a, b) => b.x0 - a.x0)[0] || CR;
      const recta = v.costado;
      if (recta) hw.recta += n; else hw.semicodo += n;
      const plates = [];
      hp.forEach(p => { const c = r2(d.y0 + p - v.y0); plates.push(r2(c - 1.6), r2(c + 1.6)); });
      addHole(v, { k: 'pl', xs: plates, ys: [3.7], note: 'Bases de bisagra de ' + d.name.replace(/, (izquierda|derecha)$/, '').toLowerCase() + ' (centros a ' + hp.map(p => r1(d.y0 + p)).join(', ') + ' del piso)' });
      let hy;
      if (d.handle === 'low') hy = [6, 25.2];
      else if (d.handle === 'high') hy = [r1(h - 25.2), r1(h - 6)];
      else { const c = r1(105 - d.y0); hy = [r1(c - 9.6), r1(c + 9.6)]; }
      hw.handles[192] = (hw.handles[192] || 0) + 1;
      fronts.push({ grupo: 'Frentes', name: d.name, mm: 16, L: w, W: h, cantos: ['L', 'L', 'A', 'A'], kind: 'door', flipY: true,
        holes: [{ k: 'cup', xs: [2.15], ys: hp, note: 'El centro va a 21.5 mm del canto' }, { k: 'hd', xs: [r1(w - 3.5)], ys: hy, note: '192 mm entre centros' }],
        slides: [], door: d, hingeOn: v.name, recta, mirror: d.hinge === 'R',
        elev: { k: 'FD_' + d.name, x0: d.x0, x1: d.x1, y0: d.y0, y1: d.y1, front: true } });
    });
    // abatibles
    o.flaps.forEach(fl => {
      const w = r1(fl.x1 - fl.x0), h = r1(fl.y1 - fl.y0);
      const cx = [10, r1(w / 2), r1(w - 10)];
      const host = byK(fl.host);
      const plates = [];
      cx.forEach(x => { const c = r2(fl.x0 + x - host.x0); plates.push(r2(c - 1.6), r2(c + 1.6)); });
      addHole(host, { k: 'pl', xs: plates, ys: [3.7], note: 'Cara de abajo: bases de bisagra de ' + fl.name.toLowerCase() });
      hw.recta += 3; hw.pistones += 2;
      hw.handles[320] = (hw.handles[320] || 0) + 1;
      fronts.push({ grupo: 'Frentes', name: fl.name, mm: 16, L: w, W: h, cantos: ['L', 'L', 'A', 'A'], kind: 'flap', flipY: true,
        holes: [{ k: 'cup', xs: cx, ys: [r2(h - 2.15)], note: 'Cara interior, centro a 21.5 mm del canto de arriba' }, { k: 'hd', xs: [r1(w / 2 - 16), r1(w / 2 + 16)], ys: [3.5], note: '320 mm entre centros' }],
        slides: [], flap: fl, elev: { k: 'FF_' + fl.name, x0: fl.x0, x1: fl.x1, y0: fl.y0, y1: fl.y1, front: true } });
    });

    // ---------- cajones ----------
    const boxPieces = [];
    const drawerList = [];
    o.drawers.forEach(g => {
      const ow = r1(g.x1 - g.x0);
      const left = V.find(v => near(v.x1, g.x0)), right = V.find(v => near(v.x0, g.x1));
      g.rows.forEach(ri => {
        const row = ROWS[ri];
        const boxW = r1(ow - 2.6);
        const fondoMm = (row.big && boxW > 60) ? 16 : 12;
        const fT = fondoMm / 10;
        const sideH = row.big ? 16 : 10;
        const total = r1(sideH + fT);
        const center = r1(row.bot + total / 2);
        [left, right].forEach(v => {
          if (!v) return;
          const ex = v.slides.find(s => near(s.y, r1(center - v.y0)));
          const label = (row.big ? 'Cajón grande' : 'Cajón chico') + (ri % 2 === 0 ? ' inferior' : ' superior');
          if (ex) { if (!ex.note.includes('ambas')) ex.note = ex.note.replace(/, cara (izquierda|derecha)$/, '') + ', en ambas caras'; }
          else v.slides.push({ y: r1(center - v.y0), x0: 0.3, x1: 35.3, note: label + (v.costado ? '' : (v === left ? ', cara derecha' : ', cara izquierda')) });
        });
        if (boxW > 60) hw.slidesHeavy++; else hw.slidesStd++;
        const fw = r1(g.fx1 - g.fx0), fh = r1(row.f[1] - row.f[0]);
        const cc = fw >= 70 ? 320 : 160;
        hw.handles[cc] = (hw.handles[cc] || 0) + 1;
        const tag = row.big ? 'grande' : 'chico';
        fronts.push({ grupo: 'Frentes', name: 'Frente de cajón ' + tag, mm: 16, L: fw, W: fh, cantos: ['L', 'L', 'A', 'A'], kind: 'dfront', flipY: true,
          holes: [{ k: 'hd', xs: [r1(fw / 2 - cc / 20), r1(fw / 2 + cc / 20)], ys: [r2(fh / 2)], note: cc + ' mm entre centros' }], slides: [],
          elev: { k: 'FK', x0: g.fx0, x1: g.fx1, y0: row.f[0], y1: row.f[1], front: true } });
        const sideY = r1(total / 2 - fT);
        const fi = r1(boxW - 2.4);
        boxPieces.push(
          { grupo: 'Cajones', name: 'Lateral de cajón ' + tag, mm: 12, L: 35, W: sideH, cantos: ['L'], flipY: true, kind: 'kside', qty: 2,
            holes: [{ k: 'pl', xs: [0.6, 34.4], ys: row.big ? [3, 13] : [1.4, 8.4], note: 'Pasante y avellanada, pija de 3.5 × 30 mm' }],
            slides: [{ y: sideY, x0: 0, x1: 35, note: 'Miembro de corredera de la caja, al ras del frente' }] },
          { grupo: 'Cajones', name: 'Frente interior de cajón ' + tag, mm: 12, L: fi, W: sideH, cantos: ['L'], flipY: true, kind: 'kfront', qty: 1,
            holes: [{ k: 'pl', xs: spread(6, fi - 6, Math.max(3, Math.round(fi / 17) + 1)), ys: [r1(sideH / 2)], note: 'Ø4 mm pasante, pija de 4 × 25 mm hacia el frente' }], slides: [] },
          { grupo: 'Cajones', name: 'Trasero interior de cajón ' + tag, mm: 12, L: fi, W: sideH, cantos: ['L'], flipY: true, kind: 'kback', qty: 1, holes: [], slides: [] },
          { grupo: 'Cajones', name: 'Fondo de cajón ' + tag, mm: fondoMm, L: boxW, W: 35, cantos: [], kind: 'kbottom', qty: 1,
            holes: [{ k: 'pl', xs: spread(6, boxW - 6, Math.max(3, Math.round(boxW / 17))), ys: [0.6, 34.4], note: 'Pasante y avellanada, pija de 3.5 × 30 mm' },
                    { k: 'pl', xs: [0.6, r1(boxW - 0.6)], ys: [9, 17.5, 26] }], slides: [] },
        );
        drawerList.push({ g, row, ri, boxW, total, center, fondoMm, sideH, sideY, x0: g.x0, x1: g.x1 });
      });
    });

    // ---------- base de carga (opcional) ----------
    const optPieces = [];
    if (withCharge) {
      const nw = r1(o.nicho.x1 - o.nicho.x0);
      optPieces.push(
        { grupo: 'Base de carga (opcional)', name: 'Fondo falso del nicho', mm: 16, L: nw, W: 54.4, cantos: ['L'], holes: [], slides: [], kind: 'plain', opc: true,
          elev: { k: 'B1', x0: o.nicho.x0, x1: o.nicho.x1, y0: 92, y1: 146.4, ghost: true } },
        { grupo: 'Base de carga (opcional)', name: 'Base del peine', mm: 12, L: 34, W: 22, cantos: ['L', 'A', 'A'], kind: 'H', opc: true,
          holes: [{ k: 'pl', xs: Array.from({ length: 7 }, (_, i) => r2(0.6 + 5.4667 * i)), ys: [5, 17], note: 'Pasante y avellanada, pija de 3.5 × 25 mm' }], slides: [] },
        { grupo: 'Base de carga (opcional)', name: 'Separador del peine', mm: 12, L: 22, W: 8.6, cantos: ['L', 'A', 'A'], holes: [], slides: [], kind: 'plain', opc: true, qty: 7 },
      );
    }

    // ---------- piezas del casco ----------
    const cascoPieces = [];
    V.forEach(v => cascoPieces.push({ grupo: 'Casco', name: v.name, mm: 16, L: v.L, W: DP, cantos: ['L'], kind: 'V', holes: v.holes, slides: v.slides, src: v,
      elev: { k: v.k, x0: v.x0, x1: v.x1, y0: v.y0, y1: v.y1 } }));
    Hs.forEach(h => cascoPieces.push({ grupo: 'Casco', name: h.name, mm: 16, L: h.L, W: DP, cantos: ['L'], kind: 'H', holes: h.holes, slides: [], src: h,
      elev: { k: h.k, x0: h.x0, x1: h.x1, y0: h.y0, y1: h.y1 } }));
    cascoPieces.push(
      { grupo: 'Casco', name: 'Zoclo frontal', mm: 16, L: W - 2 * T, W: 8, cantos: [], kind: 'Z', flipY: true,
        holes: [{ k: 'ce', xs: [0], ys: [2, 6], edge: 'L', d: 5 }, { k: 'ce', xs: [W - 2 * T], ys: [2, 6], edge: 'R', d: 5 }], slides: [],
        elev: { k: 'ZF', x0: T, x1: W - T, y0: 0, y1: 8 } },
      { grupo: 'Casco', name: 'Zoclo trasero', mm: 16, L: W - 2 * T, W: 8, cantos: [], kind: 'Z', flipY: true,
        holes: [{ k: 'ce', xs: [0], ys: [2, 6], edge: 'L', d: 5 }, { k: 'ce', xs: [W - 2 * T], ys: [2, 6], edge: 'R', d: 5 }], slides: [] },
      ...extra, ...adjPieces,
      { grupo: 'Casco', name: 'Tapa de ajuste al techo', mm: 16, L: W, W: 5, cantos: ['L', 'A', 'A'], holes: [], slides: [], kind: 'plain',
        elev: { k: 'TA', x0: 0, x1: W, y0: H, y1: H + 3 } },
    );
    hw.pins = o.adj.length * 4;

    // ---------- agrupar piezas idénticas ----------
    const all = [...cascoPieces, ...fronts, ...boxPieces, ...optPieces];
    const merged = [];
    const sig = p => [p.grupo, p.mm, p.L, p.W, p.kind, JSON.stringify(p.holes), JSON.stringify(p.slides), p.kind === 'V' ? '' : p.name.replace(/, (izquierda|derecha)$/, '')].join('|');
    all.forEach(p => {
      const s = sig(p);
      const m = merged.find(q => q._sig === s);
      const q0 = p.qty || 1;
      if (m) {
        m.qty += q0;
        if (!m.names.includes(p.name)) m.names.push(p.name);
        if (p.elev) m.elevs.push(p.elev);
      } else {
        merged.push(Object.assign({}, p, { _sig: s, qty: q0, names: [p.name], elevs: p.elev ? [p.elev] : [] }));
      }
    });
    merged.forEach(m => {
      if (m.names.length > 1) {
        if (m.kind === 'V' && m.names.every(n => n.startsWith('Costado'))) m.name = 'Costado izquierdo y derecho';
        else if (m.kind === 'door') m.name = m.names[0].replace(/, (izquierda|derecha)$/, '') + ' (izquierda y derecha)';
        else m.name = m.names.join(' / ');
      }
      if (m.kind === 'door' && m.names.length > 1) m.mirror = 'both';
    });
    // IDs
    const prefix = { 'Casco': 'C', 'Frentes': 'F', 'Cajones': 'K', 'Base de carga (opcional)': 'B' };
    const cnt = {};
    const order = ['Casco', 'Frentes', 'Cajones', 'Base de carga (opcional)'];
    merged.sort((a, b) => order.indexOf(a.grupo) - order.indexOf(b.grupo));
    merged.forEach(p => { const pf = prefix[p.grupo]; cnt[pf] = (cnt[pf] || 0) + 1; p.id = pf + cnt[pf]; });
    const idOf = k => { const p = merged.find(p => p.elevs.some(e => e.k === k)); return p ? p.id : '?'; };

    // ---------- herrajes ----------
    const cf = merged.reduce((a, p) => a + p.qty * p.holes.filter(h => h.k === 'cf').reduce((s, h) => s + h.xs.length * h.ys.length, 0), 0);
    const dw = merged.filter(p => p.kind === 'V').reduce((a, p) => a + p.qty * p.holes.filter(h => h.k === 'de').reduce((s, h) => s + h.xs.length * h.ys.length, 0), 0);
    const hardware = [
      ['1 hoja', 'fibracel blanco de 3 mm para la trasera (108 × 238)'],
    ];
    if (hw.slidesHeavy) hardware.push([hw.slidesHeavy + (hw.slidesHeavy > 1 ? ' pares' : ' par'), 'correderas de balines de extensión total de 35 cm, reforzadas (45 kg o más)']);
    if (hw.slidesStd) hardware.push([hw.slidesStd + (hw.slidesStd > 1 ? ' pares' : ' par'), 'correderas de balines de extensión total de 35 cm, estándar']);
    if (hw.recta) hardware.push([String(hw.recta), 'bisagras de cazoleta de 35 mm rectas (sobrepuestas), con base de 0 mm']);
    if (hw.semicodo) hardware.push([String(hw.semicodo), 'bisagras de cazoleta de 35 mm semicodo (para puerta que cubre media división)']);
    if (hw.pistones) hardware.push([String(hw.pistones), 'pistones de gas para puerta abatible de unos 100 N (2 por abatible)']);
    const hs = Object.entries(hw.handles).sort((a, b) => b[0] - a[0]).map(([cc, n]) => n + ' de ' + cc + ' mm').join(', ');
    hardware.push([String(Object.values(hw.handles).reduce((a, b) => a + b, 0)), 'jaladeras de barra: ' + hs + ' entre centros']);
    hardware.push(['≈' + Math.ceil(cf * 1.05), 'tornillos confirmat de 7 × 50 mm, con tapones blancos']);
    if (dw) hardware.push([String(dw), 'taquetes de madera de 8 × 30 mm']);
    if (hw.pins) hardware.push([String(hw.pins), 'soportes para entrepaño de 5 mm']);
    if (o.escuadrasGabinete) hardware.push(['2', 'escuadras chicas para la división del gabinete']);
    hardware.push(['≈150', 'pijas para aglomerado de 3.5 × 30, 4 × 25 y 4 × 40 mm']);
    hardware.push(['2 + 2', 'escuadras para fijar el mueble al muro y para la tapa de ajuste']);
    if (withCharge) hardware.push(['—', 'Base de carga: 2 escuadras chicas, 1 m de tira LED con perfil y un contacto con caja']);

    // ---------- pasos de ensamble ----------
    const steps = [];
    const done = new Set();
    const st = (title, adds, text) => { steps.push({ title, add: adds.slice(), done: Array.from(done), text }); adds.forEach(a => done.add(a)); };
    const dividersOn = k => V.filter(v => !v.costado && Hs.find(h => h.k === k && near(h.y1, v.y0) && h.x0 <= v.x0 + 0.05 && h.x1 >= v.x1 - 0.05));
    st('Arma la base', ['PI', 'ZF'], 'Pon cola en el canto de arriba de los dos zoclos, apoya el piso (' + idOf('PI') + ') encima y atorníllalo desde arriba con 8 pijas de 4 × 40 mm por las guías. El zoclo frontal queda 4 cm hacia atrás del canto del piso y el trasero al ras de la orilla trasera.');
    const onPiso = dividersOn('PI');
    st('Acuesta el costado izquierdo y fija la base', ['CL'], 'Acuesta el costado izquierdo (' + idOf('CL') + ') con la cara interior hacia arriba, sobre una cobija o cartón. Presenta la base y mete los confirmat: 3 al piso y 2 a cada zoclo. No los aprietes a tope todavía.');
    onPiso.forEach(v => st('Coloca la ' + v.name.toLowerCase(), [v.k], 'Pon cola en los barrenos del piso y mete 3 taquetes. Asienta la ' + v.name.toLowerCase() + ' (' + idOf(v.k) + ') sobre ellos, a plomo. Se termina de sujetar con las piezas de arriba.' + (v.k === 'DG' ? ' Refuérzala con 2 escuadras chicas por dentro del gabinete.' : '')));
    const midH = Hs.filter(h => h.k !== 'PI' && h.k !== 'TE').sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
    midH.forEach(h => {
      const to = joints.filter(j => j.a === h.k).map(j => byK(j.b).name.toLowerCase());
      const fromV = joints.filter(j => j.b === h.k && byK(j.a) && byK(j.a).y1 && near(byK(j.a).y1, h.y0)).map(j => byK(j.a));
      let text = 'Va a ' + r1(h.y0 + T / 2) + ' cm del piso (centro de la pieza). Se fija con 3 confirmat en cada extremo a ' + to.join(' y ') + '.';
      fromV.forEach(v => {
        if (v.topDowel) text += ' Antes, pon cola y taquetes en el canto de arriba de la ' + v.name.toLowerCase() + ' y baja la pieza sobre ellos, con los barrenos ciegos hacia abajo.';
        else text += ' También recibe desde arriba 3 confirmat hacia la ' + v.name.toLowerCase() + '.';
      });
      st('Coloca ' + art(h.name) + ' ' + h.name.toLowerCase(), [h.k], text);
      dividersOn(h.k).forEach(v => st('Coloca la ' + v.name.toLowerCase(), [v.k], 'Atorníllala desde abajo de la ' + h.name.toLowerCase() + ' con 3 confirmat. Pon cola y taquetes en su canto de arriba si la pieza de encima es la cubierta. Revisa con escuadra que quede a plomo.'));
    });
    st('Coloca el techo', ['TE'], 'Va a ' + r1(H - T / 2) + ' cm del piso. Lleva 3 confirmat al costado izquierdo' + (V.some(v => !v.costado && near(v.y1, H - T)) ? ' y 3 desde arriba hacia la división alta' : '') + '.');
    st('Cierra con el costado derecho', ['CR'], 'Presenta el costado derecho (' + idOf('CR') + ') encima, haz coincidir todos los barrenos y mete los confirmat. Ahora sí, aprieta todos los confirmat del mueble.');
    const diag = r1(Math.hypot(W, H));
    st('Escuadra y clava la trasera', ['TR'], 'Haz en el fibracel el recorte para el contacto que viene de la recámara, con medidas tomadas en obra. Mide las dos diagonales del casco: deben dar lo mismo (≈ ' + diag + ' cm). Pon cola en todas las orillas traseras y clava o engrapa el fibracel cada 10 cm, también sobre las repisas y divisiones.');
    const fal = Hs.filter(h => h.faldon).map(h => 'FA_' + h.k);
    if (fal.length) st('Pon el faldón del altillo', fal, 'Pega el faldón bajo el canto frontal del piso del altillo y atorníllalo desde arriba con pijas de 4 × 40 mm. Si llevas tira LED, pégala detrás del faldón antes de fijarlo.');
    st('Coloca las correderas en el casco', ['SL'], 'Separa cada corredera en sus dos miembros. Atornilla el miembro del casco centrado en la línea a lápiz, 3 mm hacia atrás del canto frontal. Usa primero los barrenos ovalados para poder ajustar.');
    st('Coloca el mueble en el nicho y fíjalo al muro', ['WALL', 'TA'], 'Levanta el mueble entre dos personas y mételo al hueco. Nivela con calzas o niveladores, porque el piso tiene unos 3 cm de desnivel. Fíjalo al muro del fondo con 2 escuadras sobre el techo; con los cajones abiertos el mueble puede volcarse. Corta la tapa de ajuste a la altura que falte y fíjala con 2 escuadras chicas.');
    st('Arma y mete los cajones', ['BX'], 'Arma cada caja como se explica en la sección de cajones, atornilla el miembro de corredera en cada lateral y mete el cajón hasta que enganche. Empieza por el de abajo.');
    st('Monta los frentes de cajón', ['FK'], 'Pega dos tiras de cinta doble cara en el frente interior de la caja. Presenta el frente con calzas de 3 mm entre frentes y 2 mm en las orillas, presiónalo y saca el cajón con cuidado. Atorníllalo desde adentro con pijas de 4 × 25 mm y pon las jaladeras.');
    if (o.doors.length) st('Cuelga las puertas', o.doors.map(d => 'FD_' + d.name), 'Mete las bisagras en las cazoletas y atorníllalas. Atornilla las bases donde marcan los planos, engancha cada puerta y ajústala con los 3 tornillos de la bisagra hasta tener 3 mm parejos entre puertas. Coloca las jaladeras.');
    if (o.flaps.length) st('Coloca los abatibles y sus pistones', o.flaps.map(f => 'FF_' + f.name), 'Atornilla las bases de bisagra bajo la repisa fija del altillo y bajo el techo, donde marcan los planos. Cuelga cada abatible y ajústalo. Coloca los 2 pistones de cada abatible marcando sus barrenos con la plantilla del fabricante, uno en cada costado. Pon las jaladeras.');
    const lastAdd = o.adj.map((a, i) => 'AJ' + i).concat(o.adj.map((a, i) => 'FAJ' + i));
    if (withCharge) lastAdd.push('B1');
    st('Termina el interior', lastAdd, (o.adj.length ? 'Pon 4 soportes en los barrenos y apoya ' + o.adj.map(a => 'el ' + a.name.toLowerCase()).join(' y ') + '. ' : '') + (withCharge ? 'Coloca el fondo falso del nicho a 8 cm del fondo, con 2 cm libres abajo para los cables, y sujétalo con 2 escuadras chicas al piso del altillo. ' : '') + 'Pon los tapones en los confirmat que queden a la vista.');

    // ---------- elevación ----------
    const elev = [];
    merged.forEach(p => p.elevs.forEach(e => elev.push(Object.assign({}, e, { id: p.id }))));
    drawerList.forEach(d => elev.push({ k: 'SL', x0: d.x0 + 1, x1: d.x1 - 1, y0: d.center, y1: d.center, slide: true }));
    drawerList.forEach(d => elev.push({ k: 'BX', x0: d.x0 + 1.3, x1: d.x1 - 1.3, y0: d.row.bot, y1: r1(d.row.bot + d.total), box: true }));
    elev.push({ k: 'TR', x0: 0, x1: W, y0: 0, y1: H, back: true });
    const slideYs = [...new Set(drawerList.map(d => d.center))];

    // ---------- resumen de alturas ----------
    const heights = [];
    heights.push(['0–8', 'Zoclo frontal (remetido 4 cm) y zoclo trasero']);
    [...Hs].sort((a, b) => a.y0 - b.y0).forEach(h => heights.push([r1(h.y0) + '–' + r1(h.y1), h.name + (h.x1 - h.x0 < 100 ? ' (' + r1(h.L) + ' de ancho)' : '')]));
    V.filter(v => !v.costado).forEach(v => heights.push([r1(v.y0) + '–' + r1(v.y1), v.name + ', con su cara izquierda a ' + r1(v.x0 - T) + ' cm del costado izquierdo por dentro']));
    o.adj.forEach(a => heights.push([String(a.y), a.name + ', posición sugerida']));
    heights.sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]));

    return {
      key, option: o, pieces: merged, hardware, steps, elev, slideYs, heights, drawers: drawerList,
      dims: { W, H, DP, T },
      boxes: [...new Map(drawerList.map(d => [d.boxW + 'x' + d.total, d])).values()],
    };
  }

  function spread(a, b, n) {
    if (n <= 1) return [r1((a + b) / 2)];
    return Array.from({ length: n }, (_, i) => r1(a + (b - a) * i / (n - 1)));
  }
  function art(name) { return /^(Cubierta|Repisa|División)/.test(name) ? 'la' : 'el'; }

  global.Mueble = { OPTIONS, build };
})(window);
