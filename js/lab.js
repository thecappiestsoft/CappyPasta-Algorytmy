/* CappyPasta – Algorytmy · laboratoria: przyciski [data-lab] w teorii otwierają symulator z gotowym przykładem
   – CappySimGraph (grafy i automaty, np. Dijkstra krok po kroku) albo CappySimLogic (układy logiczne, data-app="logic").
   W wersji jednoplikowej symulatory są wbudowane (base64 → adres blob:). */
'use strict';
(function () {
  const APPS = {
    graph: { name: 'CappySimGraph', file: 'kapisimgraph', hint: ['Zmieniaj graf, wybieraj algorytmy, krokuj ⏪ ⏩. Esc zamyka.', 'Change the graph, pick algorithms, step ⏪ ⏩. Esc closes.'] },
    logic: { name: 'CappySimLogic', file: 'kapisimlogic', hint: ['Klikaj przełączniki, patrz na diody i tabelę prawdy. Esc zamyka.', 'Click the switches, watch the LEDs and the truth table. Esc closes.'] },
  };
  const urls = {};
  const src = (app = 'graph') => { const A = APPS[app] || APPS.graph; if (urls[app]) return urls[app]; const el = document.getElementById(A.file + '-b64'); if (!el) return (urls[app] = 'lab/' + A.file + '.html'); const bin = atob(el.textContent.trim()); const bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); return (urls[app] = URL.createObjectURL(new Blob([bytes], { type: 'text/html' }))); };
  const lang = () => (typeof S !== 'undefined' && S.lang === 'en' ? 'en' : 'pl');
  const T = (pl, en) => (lang() === 'en' ? en : pl);
  const close = () => { const o = document.getElementById('lab-ov'); if (o) o.remove(); document.removeEventListener('keydown', esc, true); };
  const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  /** open(szablon, { app, run, tab, word, algo, src, dst, expr, title }) – pozostałe pola trafiają do adresu symulatora */
  const open = (tpl, o = {}) => {
    close(); const app = APPS[o.app] ? o.app : 'graph', A = APPS[app];
    const extra = Object.entries(o).filter(([k, v]) => v !== undefined && v !== '' && !['app', 'run'].includes(k)).map(([k, v]) => '&' + k + '=' + encodeURIComponent(v)).join('');
    const hash = `#${tpl ? 'template=' + encodeURIComponent(tpl) + '&' : ''}nostart=1&embed=1&lang=${lang()}${o.run === false ? '' : '&run=1'}${extra}`;
    const ov = document.createElement('div'); ov.id = 'lab-ov'; ov.className = 'lab-ov';
    ov.innerHTML = `<div class="lab-win" role="dialog" aria-modal="true"><div class="lab-bar"><b>🧪 ${T('Laboratorium', 'Lab')}: ${A.name}</b><span class="lab-hint">${T(...A.hint)}</span><a class="lab-btn2" href="${src(app)}${hash.replace('&embed=1', '')}" target="_blank" rel="noopener">↗ ${T('Nowa karta', 'New tab')}</a><button class="lab-btn2" data-lab-close>✕</button></div><iframe src="${src(app)}${hash}" title="${A.name}"></iframe></div>`;
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-lab-close]')) close(); });
    document.body.appendChild(ov); document.addEventListener('keydown', esc, true); setTimeout(() => { const f = ov.querySelector('iframe'); f && f.focus(); }, 300);
  };
  window.addEventListener('message', e => { if (e.data && e.data.kapilab === 'close') close(); }); // Esc wewnątrz laboratorium
  window.CappyLab = { open, close, src, APPS };
  document.addEventListener('click', e => { const b = e.target.closest('[data-lab]'); if (!b) return; e.preventDefault(); e.stopPropagation(); const o = Object.assign({}, b.dataset); delete o.lab; o.run = b.dataset.run !== '0'; open(b.dataset.lab, o); }, true);
})();
