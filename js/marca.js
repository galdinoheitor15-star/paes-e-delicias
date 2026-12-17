// Desenho do logo da casa (chapéu de chef, ramo de trigo, círculo pontilhado e faixa com o nome).
// Redesenhado a partir da placa da loja do Nassau; trocar pelo vetor oficial quando a casa enviar.
const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs, pai) {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  pai && pai.appendChild(n);
  return n;
}

export function desenharMarca(svg, { pontos = 30 } = {}) {
  svg.innerHTML = '';
  const g = el('g', { class: 'marca__g' }, svg);

  // círculo de pontos (abre embaixo, onde passa a faixa)
  const gp = el('g', { class: 'marca__pontos' }, g);
  const cx = 160, cy = 138, r = 128;
  for (let i = 0; i < pontos; i++) {
    const a = (-90 + (360 / pontos) * i) * Math.PI / 180;
    const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
    if (y > 196 && y < 262 && Math.abs(x - cx) > 60) continue; // escondido pela faixa
    el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 4.6 }, gp);
  }

  // chapéu: copa em três gomos + aba
  el('path', {
    class: 'marca__traco marca__chapeu',
    d: 'M128 150 C96 150 88 106 118 100 C112 64 152 54 166 80 C178 52 222 62 212 100 C240 104 236 148 204 150',
  }, g);
  el('path', { class: 'marca__traco marca__aba', d: 'M138 120 L138 168 M190 120 L190 168 M142 116 Q164 110 186 116' }, g);

  // ramo de trigo
  const gt = el('g', { class: 'marca__trigo' }, g);
  el('path', { class: 'marca__traco marca__caule', d: 'M66 196 Q150 178 262 166' }, gt);
  const folhas = [[96, 189], [124, 183], [152, 178], [180, 174], [208, 170], [236, 167]];
  folhas.forEach(([x, y]) => {
    el('path', { class: 'marca__folha', d: `M${x} ${y} q16 -22 34 -20 q-12 16 -34 20 Z` }, gt);
    el('path', { class: 'marca__folha', d: `M${x} ${y} q18 6 30 22 q-20 -2 -30 -22 Z` }, gt);
  });

  // faixa com o nome
  const gf = el('g', { class: 'marca__faixa', transform: 'rotate(-4 160 226)' }, g);
  el('rect', { x: 14, y: 196, width: 292, height: 62, rx: 8, class: 'marca__fita' }, gf);
  const t = el('text', { x: 160, y: 238, 'text-anchor': 'middle', textLength: 252, lengthAdjust: 'spacingAndGlyphs', class: 'marca__nome' }, gf);
  t.textContent = 'pães & delícias';
  el('path', { class: 'marca__onda', d: 'M168 249 q30 -8 60 -2 t60 -4' }, gf);
  return svg;
}
