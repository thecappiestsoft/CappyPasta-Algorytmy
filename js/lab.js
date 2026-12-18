/* KapiPasta – Algorytmy · laboratorium KapiSimGraph: przyciski [data-lab] w teorii otwierają symulator grafów i automatów
   z gotowym przykładem (np. Dijkstra krok po kroku). W wersji jednoplikowej symulator jest wbudowany (base64 → adres blob:). */
'use strict';
(function () {
  let url = null;
  const src = () => { if (url) return url; const el = document.getElementById('kapisimgraph-b64'); if (!el) return (url = 'lab/kapisimgraph.html'); const bin = atob(el.textContent.trim()); const bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); return (url = URL.createObjectURL(new Blob([bytes], { type: 'text/html' }))); };
  const lang = () => (typeof S !== 'undefined' && S.lang === 'en' ? 'en' : 'pl');
  const T = (pl, en) => (lang() === 'en' ? en : pl);
  const close = () => { const o = document.getElementById('lab-ov'); if (o) o.remove(); document.removeEventListener('keydown', esc, true); };
  const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const open = (tpl, o = {}) => {
    close(); const hash = `#template=${encodeURIComponent(tpl)}&nostart=1&embed=1&lang=${lang()}${o.run === false ? '' : '&run=1'}${o.tab ? '&tab=' + o.tab : ''}${o.word ? '&word=' + encodeURIComponent(o.word) : ''}${o.algo ? '&algo=' + o.algo : ''}${o.src ? '&src=' + encodeURIComponent(o.src) : ''}${o.dst ? '&dst=' + encodeURIComponent(o.dst) : ''}`;
    const ov = document.createElement('div'); ov.id = 'lab-ov'; ov.className = 'lab-ov';
    ov.innerHTML = `<div class="lab-win" role="dialog" aria-modal="true"><div class="lab-bar"><b>🧪 ${T('Laboratorium', 'Lab')}: KapiSimGraph</b><span class="lab-hint">${T('Zmieniaj graf, wybieraj algorytmy, krokuj ⏪ ⏩. Esc zamyka.', 'Change the graph, pick algorithms, step ⏪ ⏩. Esc closes.')}</span><a class="lab-btn2" href="${src()}${hash.replace('&embed=1', '')}" target="_blank" rel="noopener">↗ ${T('Nowa karta', 'New tab')}</a><button class="lab-btn2" data-lab-close>✕</button></div><iframe src="${src()}${hash}" title="KapiSimGraph"></iframe></div>`;
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-lab-close]')) close(); });
    document.body.appendChild(ov); document.addEventListener('keydown', esc, true); setTimeout(() => { const f = ov.querySelector('iframe'); f && f.focus(); }, 300);
  };
  window.addEventListener('message', e => { if (e.data && e.data.kapilab === 'close') close(); }); // Esc wewnątrz laboratorium
  window.KapiLab = { open, close, src };
  document.addEventListener('click', e => { const b = e.target.closest('[data-lab]'); if (!b) return; e.preventDefault(); e.stopPropagation(); open(b.dataset.lab, { run: b.dataset.run !== '0', tab: b.dataset.tab, word: b.dataset.word, algo: b.dataset.algo, src: b.dataset.src, dst: b.dataset.dst }); }, true);
})();
