(function () {
  'use strict';
  const O = Mueble.OPTIONS;
  const state = { opt: 'D', tab: 'manual', charge: false };
  const $ = s => document.querySelector(s);

  // Lee el estado desde el hash: #D-manual
  function readHash() {
    const m = (location.hash || '').slice(1).match(/^([A-E])(?:-(3d|despiece|manual))?$/i);
    if (m) { state.opt = m[1].toUpperCase(); if (m[2]) state.tab = m[2].toLowerCase(); }
  }
  function writeHash() {
    const h = '#' + state.opt + '-' + state.tab;
    if (location.hash !== h) history.replaceState(null, '', h);
  }
  try { const c = localStorage.getItem('mueble-carga'); if (c) state.charge = c === '1'; } catch (e) {}
  readHash();

  // Selector
  $('#picker').innerHTML = Object.values(O).map(o =>
    `<button class="opt" type="button" data-opt="${o.key}"><span class="k">${o.key}</span><span><b>${o.name}</b><small>${o.summary}</small></span></button>`).join('');
  document.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => { state.opt = b.dataset.opt; render(); }));
  document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => { state.tab = b.dataset.tab; render(); }));
  $('#charge').checked = state.charge;
  $('#charge').addEventListener('change', e => { state.charge = e.target.checked; try { localStorage.setItem('mueble-carga', state.charge ? '1' : '0'); } catch (er) {} render(); });
  $('#print').addEventListener('click', () => {
    if (state.tab === '3d') { state.tab = 'manual'; render(); }
    setTimeout(() => window.print(), 50);
  });
  $('#csv').addEventListener('click', () => {
    const model = Mueble.build(state.opt, { charge: state.charge });
    const blob = new Blob([Render.csv(model)], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'cortes-opcion-' + state.opt + (state.charge ? '-con-base-de-carga' : '') + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  window.addEventListener('hashchange', () => { readHash(); render(); });

  let frame = null;
  function render() {
    writeHash();
    document.documentElement.classList.toggle('mode-3d', state.tab === '3d');
    document.querySelectorAll('.opt').forEach(b => b.setAttribute('aria-pressed', b.dataset.opt === state.opt));
    document.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === state.tab));
    const o = O[state.opt];
    $('#optinfo').innerHTML = `<h2>Opción ${o.key}: ${o.name}</h2><p>${o.summary}</p>`;
    document.title = 'Opción ' + o.key + ' · Mueble del pasillo';
    const c = $('#content');
    if (state.tab === '3d') {
      if (!frame || !c.contains(frame)) {
        c.innerHTML = '';
        frame = document.createElement('iframe');
        frame.id = 'view3d'; frame.title = 'Modelo 3D de la opción ' + o.key;
        frame.src = '3d.html#' + o.key;
        c.appendChild(frame);
      } else {
        try { frame.contentWindow.location.hash = o.key; } catch (e) { frame.src = '3d.html#' + o.key; }
      }
      return;
    }
    frame = null;
    const model = Mueble.build(state.opt, { charge: state.charge });
    c.innerHTML = state.tab === 'despiece' ? Render.despieceHtml(model) : Render.manualHtml(model);
  }
  render();
})();
