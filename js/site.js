// Pães & Delícias — abertura, rolagem suave, cenas e pedido pelo WhatsApp
import Lenis from '../vendor/lenis.mjs';
import { desenharMarca } from './marca.js';
import { CATEGORIAS, ITENS, WHATS, reais } from './dados.js';

const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const grande = matchMedia('(min-width: 900px)');
const CHAVE = 'pd_pedido';
let pedido = {};
try { pedido = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { }
for (const id in pedido) if (!ITENS.has(id)) delete pedido[id];

$$('[data-marca]').forEach(svg => desenharMarca(svg));
$('.marca--grande').classList.add('marca--clara');
$('.marca--capa').classList.add('marca--clara');
$('.marca--rodape').classList.add('marca--clara');

/* ---------- Rolagem suave ---------- */
let lenis = null;
if (!calmo) {
  lenis = new Lenis({ lerp: 0.1, autoRaf: false, prevent: n => !!n.closest?.('.pedido, .abas, .vitrine__trilho') });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
function rolarPara(alvo) {
  const y = alvo === '#inicio' ? 0 : $(alvo);
  if (lenis) lenis.scrollTo(y, { duration: 1.4, offset: alvo === '#inicio' ? 0 : -10 });
  else (y === 0 ? scrollTo({ top: 0 }) : y.scrollIntoView());
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.getAttribute('href') === '#') return;
  const id = a.getAttribute('href');
  if (id === '#conteudo' || !$(id)) return;
  e.preventDefault();
  fecharMenu();
  if (a.dataset.irAba) escolherAba(a.dataset.irAba);
  rolarPara(id);
  history.replaceState(null, '', id);
});

/* ---------- Topo ---------- */
const topo = $('#topo');
let ultimoY = 0;
function atualizarTopo() {
  const y = scrollY;
  topo.classList.toggle('rolou', y > 40);
  topo.classList.toggle('some', y > 600 && y > ultimoY + 4 && !menuAberto());
  if (y < ultimoY - 4) topo.classList.remove('some');
  ultimoY = y;
}
addEventListener('scroll', atualizarTopo, { passive: true });
atualizarTopo();

const botaoMenu = $('.topo__menu'), menuCel = $('#menu-cel');
const menuAberto = () => botaoMenu.getAttribute('aria-expanded') === 'true';
function fecharMenu() {
  if (!menuAberto()) return;
  botaoMenu.setAttribute('aria-expanded', 'false');
  botaoMenu.setAttribute('aria-label', 'Abrir menu');
  menuCel.hidden = true; topo.classList.remove('rolou-menu'); lenis?.start();
}
botaoMenu.addEventListener('click', () => {
  if (menuAberto()) return fecharMenu();
  botaoMenu.setAttribute('aria-expanded', 'true');
  botaoMenu.setAttribute('aria-label', 'Fechar menu');
  menuCel.hidden = false; topo.classList.add('rolou'); lenis?.stop();
  gsap.from($$('a', menuCel), { y: 30, opacity: 0, stagger: .05, duration: .6, ease: 'power3.out' });
});

/* ---------- Abertura + entrada do início ---------- */
function entradaInicio() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.inicio__titulo .l > span', { yPercent: 110, duration: 1.3, stagger: .1 })
    .fromTo('[data-forno]', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 26px 26px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 26px 26px)', duration: 1.6, ease: 'expo.inOut' }, 0)
    .from('.forno__foto img', { scale: 1.35, duration: 2.2 }, 0)
    .from('.inicio [data-entra]', { y: 24, opacity: 0, duration: 1, stagger: .08 }, .35)
    .from('.inicio__selo', { scale: 0, rotate: -90, duration: 1.2, ease: 'back.out(1.6)' }, .7)
    .from('.inicio__mini', { scale: .4, opacity: 0, duration: 1.1, ease: 'back.out(1.4)' }, .85)
    .from('.topo__dentro', { y: -20, opacity: 0, duration: .9 }, .5);
  return tl;
}

function abertura() {
  const caixa = $('#abertura');
  if (calmo || document.documentElement.classList.contains('ja-abriu')) {
    caixa.remove();
    if (!calmo) entradaInicio();
    return;
  }
  lenis?.stop();
  caixa.style.clipPath = 'inset(0% 0% 0% 0%)';
  const svg = $('.marca--grande');
  const tracos = $$('.marca__traco', svg);
  tracos.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const terminar = () => {
    try { sessionStorage.setItem('pd_abriu', '1'); } catch (e) { }
    lenis?.start();
  };
  tl.from($$('.marca__pontos circle', svg), { scale: 0, transformOrigin: 'center', duration: .45, stagger: { each: .025 }, ease: 'back.out(3)' })
    .to(tracos, { strokeDashoffset: 0, duration: 1.1, stagger: .15, ease: 'power2.inOut' }, .25)
    .from($$('.marca__folha', svg), { scale: 0, transformOrigin: '0% 50%', duration: .5, stagger: .04, ease: 'back.out(2)' }, .8)
    .from($('.marca__fita', svg), { scaleX: 0, transformOrigin: 'left center', duration: .7, ease: 'expo.out' }, 1.05)
    .from($('.marca__nome', svg), { clipPath: 'inset(0 100% 0 0)', duration: .9, ease: 'power2.inOut' }, 1.3)
    .from($('.marca__onda', svg), { opacity: 0, duration: .4 }, 1.9)
    .to('.abertura__linha', { opacity: 1, y: 0, duration: .6 }, 1.8)
    .to('.abertura__palco', { scale: .92, opacity: 0, duration: .6, ease: 'power2.in' }, 2.7)
    .to(caixa, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, 2.95)
    .add(entradaInicio(), 3.35)
    .add(() => { caixa.remove(); terminar(); }, 4.1);
  $('.abertura__pular').addEventListener('click', () => tl.progress(.73));
  addEventListener('keydown', function pular(e) { if (e.key === 'Escape' && caixa.isConnected) { tl.progress(.73); removeEventListener('keydown', pular); } });
}
document.fonts.ready.then(abertura);

/* ---------- Início: a foto respira ao rolar ---------- */
if (!calmo) {
  gsap.to('.forno__foto img', { yPercent: 8, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.inicio', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.inicio__mini', { yPercent: -40, ease: 'none', scrollTrigger: { trigger: '.inicio', start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- O dia: das 7h às 22h ---------- */
const marcas = $('.relogio__marcas');
for (let i = 0; i < 12; i++) {
  const a = i * 30 * Math.PI / 180;
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('cx', 100 + 80 * Math.sin(a)); c.setAttribute('cy', 100 - 80 * Math.cos(a)); c.setAttribute('r', i % 3 ? 2 : 4);
  marcas.appendChild(c);
}
const CEUS = [
  { bg: '#f6ead6', fg: '#3a2f28' },   // amanhecer
  { bg: '#fbf1df', fg: '#3a2f28' },   // meio-dia
  { bg: '#f3c99d', fg: '#2a211b' },   // tarde
  { bg: '#1d3a2e', fg: '#fbf3e6' },   // noite
];
const HORAS = [7, 11.5, 15, 19];
const graus = h => ({ h: (h % 12) * 30, m: (h % 1) * 360 });

ScrollTrigger.matchMedia({
  '(min-width: 900px) and (prefers-reduced-motion: no-preference)': () => {
    const sec = $('.dia');
    sec.classList.add('dia--fixo');
    const caps = $$('.cap', sec);
    const ceu = $('.dia__ceu'), rotHora = $('[data-hora]', sec);
    const pH = $('.relogio__ponteiro--h'), pM = $('.relogio__ponteiro--m');
    gsap.set(caps.slice(1), { autoAlpha: 0 });
    gsap.set(ceu, { backgroundColor: CEUS[0].bg }); gsap.set(sec, { color: CEUS[0].fg });
    gsap.set([pH, pM], { svgOrigin: '100 100' });
    gsap.set(pH, { rotation: graus(7).h }); gsap.set(pM, { rotation: 0 });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + innerHeight * 3.2, pin: '.dia__palco', scrub: .8, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: s => { const i = Math.min(3, Math.round(s.progress * 3)); if (rotHora.dataset.i != i) trocarHora(i); } },
    });
    let horaAtual = 0;
    function trocarHora(i) {
      rotHora.dataset.i = i;
      const dir = i > horaAtual ? 1 : -1; horaAtual = i;
      gsap.timeline().to(rotHora, { yPercent: -110 * dir, duration: .25, ease: 'power2.in' })
        .add(() => { rotHora.textContent = caps[i].dataset.hora; })
        .fromTo(rotHora, { yPercent: 110 * dir }, { yPercent: 0, duration: .45, ease: 'expo.out' });
    }
    for (let i = 1; i < caps.length; i++) {
      const prev = caps[i - 1], cur = caps[i];
      const at = i - 1;
      tl.to(prev.querySelector('.cap__foto img'), { scale: 1.12, duration: 1 }, at)
        .to(prev.querySelector('.cap__texto'), { y: -40, autoAlpha: 0, duration: .45 }, at + .15)
        .set(cur, { autoAlpha: 1 }, at + .2)
        .fromTo(cur.querySelector('.cap__foto'), { clipPath: 'inset(100% 0% 0% 0% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: .75, ease: 'power2.inOut' }, at + .2)
        .fromTo(cur.querySelector('.cap__foto img'), { scale: 1.3 }, { scale: 1, duration: .9, ease: 'power2.out' }, at + .2)
        .fromTo(cur.querySelector('.cap__texto'), { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5 }, at + .55)
        .set(prev, { autoAlpha: 0 }, at + 1)
        .to(ceu, { backgroundColor: CEUS[i].bg, duration: 1 }, at)
        .to(sec, { color: CEUS[i].fg, duration: 1 }, at)
        .to(pH, { rotation: graus(HORAS[i]).h + (i === 3 ? 360 : 0), duration: 1 }, at)
        .to(pM, { rotation: 360 * (i * 2), duration: 1 }, at);
    }
    tl.to({}, { duration: .3 });
    return () => { sec.classList.remove('dia--fixo'); gsap.set([caps, ceu, sec, pH, pM, ...$$('.cap *', sec)], { clearProps: 'all' }); };
  },
  '(max-width: 899px) and (prefers-reduced-motion: no-preference)': () => {
    const sec = $('.dia');
    $$('.cap', sec).forEach((cap, i) => {
      gsap.fromTo(cap.querySelector('.cap__foto'), { clipPath: 'inset(18% 8% 18% 8% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: cap, start: 'top 95%', end: 'top 45%', scrub: true } });
      ScrollTrigger.create({ trigger: cap, start: 'top 60%', end: 'bottom 40%', onToggle: s => s.isActive && gsap.to('.dia__ceu', { backgroundColor: CEUS[i].bg, duration: .8 }) && gsap.to(sec, { color: CEUS[i].fg, duration: .8 }) });
    });
  },
});

/* ---------- Cardápio ---------- */
const abas = $('[data-abas]'), painel = $('[data-painel]'), painel2 = $('[data-painel2]'), polaroid = $('[data-polaroid]');
let abaAtual = null;
abas.innerHTML = CATEGORIAS.map((c, i) => `<button class="aba" role="tab" id="aba-${c.id}" aria-controls="painel-cardapio" aria-selected="false" tabindex="-1" data-aba="${c.id}">${c.nome}<small>${c.mao}</small></button>`).join('');
painel.id = 'painel-cardapio'; painel.setAttribute('role', 'tabpanel');

const linhaItem = it => `<li class="item">
  <span class="item__nome">${it.nome}</span>
  <span class="item__preco">${reais(it.preco)}</span>
  ${it.desc ? `<span class="item__desc">${it.desc}</span>` : ''}
  <button class="item__mais" type="button" data-add="${it.id}" aria-label="Adicionar ${it.nome} ao pedido">+</button>
</li>`;

function escolherAba(id, { animar = true } = {}) {
  const c = CATEGORIAS.find(c => c.id === id);
  if (!c || abaAtual === id) return;
  abaAtual = id;
  $$('.aba', abas).forEach(b => { const s = b.dataset.aba === id; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; });
  painel.setAttribute('aria-labelledby', 'aba-' + id);
  const ativa = $(`#aba-${id}`); if (!grande.matches) abas.scrollTo({ left: ativa.offsetLeft - 12, behavior: animar ? 'smooth' : 'auto' });
  const meio = grande.matches ? Math.ceil(c.itens.length / 2) : c.itens.length;
  const a = c.itens.slice(0, meio), b = c.itens.slice(meio);
  painel.innerHTML = `<div class="painel__cabeca"><h3>${c.nome}</h3><span>${c.mao}</span></div><ul class="itens">${a.map(linhaItem).join('')}</ul>${b.length ? '' : `<p class="painel__nota">${c.nota}</p><p class="painel__fonte">Preços do cardápio de ${c.fonte}.</p>`}`;
  painel2.innerHTML = b.length ? `<div class="painel__cabeca" aria-hidden="true"><h3>&nbsp;</h3></div><ul class="itens">${b.map(linhaItem).join('')}</ul><p class="painel__nota">${c.nota}</p><p class="painel__fonte">Preços do cardápio de ${c.fonte}.</p>` : '';
  marcarAdicionados();
  if (animar && !calmo) {
    gsap.fromTo($$('.painel__cabeca, .item, .painel__nota', painel).concat($$('.item, .painel__nota', painel2)), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .025, ease: 'power3.out' });
    gsap.timeline().to(polaroid.parentElement, { rotate: 8, y: 20, opacity: 0, duration: .25, ease: 'power2.in' })
      .add(() => { polaroid.src = `img/${c.foto}-800.webp`; })
      .to(polaroid.parentElement, { rotate: -5, y: 0, opacity: 1, duration: .6, ease: 'back.out(1.6)' });
  } else polaroid.src = `img/${c.foto}-800.webp`;
}
abas.addEventListener('click', e => { const b = e.target.closest('[data-aba]'); if (b) escolherAba(b.dataset.aba); });
abas.addEventListener('keydown', e => {
  const bs = $$('.aba', abas), i = bs.indexOf(document.activeElement);
  const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (i < 0 || !k) return;
  e.preventDefault();
  const n = bs[(i + k + bs.length) % bs.length]; n.focus(); escolherAba(n.dataset.aba);
});
escolherAba('cafe', { animar: false });
grande.addEventListener('change', () => { const id = abaAtual; abaAtual = null; escolherAba(id, { animar: false }); });

ScrollTrigger.matchMedia({
  '(min-width: 900px) and (prefers-reduced-motion: no-preference)': () => {
    const esq = $('[data-folha="esq"]'), dir = $('[data-folha="dir"]');
    const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-menu3d]', start: 'top 92%', end: 'top 22%', scrub: 1 } });
    tl.fromTo(dir, { rotationY: -180 }, { rotationY: 0, ease: 'power2.inOut', duration: 1 })
      .fromTo(esq, { rotationY: 180 }, { rotationY: 0, ease: 'power2.inOut', duration: 1 }, .45)
      .fromTo('[data-menu3d]', { scale: .86, xPercent: 0 }, { scale: 1, ease: 'power2.out', duration: 1.45 }, 0);
    return () => gsap.set([esq, dir, '[data-menu3d]'], { clearProps: 'all' });
  },
});

/* ---------- Vitrine ---------- */
ScrollTrigger.matchMedia({
  '(min-width: 900px) and (prefers-reduced-motion: no-preference)': () => {
    const trilho = $('[data-trilho]');
    trilho.style.overflow = 'visible';
    const dist = () => trilho.scrollWidth - innerWidth;
    const vits = $$('.vit.foto', trilho);
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.vitrine', start: 'top top', end: () => '+=' + dist(), pin: '.vitrine__palco', scrub: .8, invalidateOnRefresh: true } });
    tl.to(trilho, { x: () => -dist(), ease: 'none' });
    vits.forEach(v => {
      gsap.fromTo(v, { '--brilho': '-120%' }, { '--brilho': '120%', ease: 'none', scrollTrigger: { trigger: v, containerAnimation: tl, start: 'left 85%', end: 'right 15%', scrub: true } });
      gsap.fromTo(v.querySelector('img'), { scale: 1.18, xPercent: -6 }, { scale: 1.02, xPercent: 6, ease: 'none', scrollTrigger: { trigger: v, containerAnimation: tl, start: 'left right', end: 'right left', scrub: true } });
    });
    return () => { trilho.style.overflow = ''; gsap.set([trilho, ...vits, ...$$('img', trilho)], { clearProps: 'all' }); };
  },
});

/* ---------- Natal ---------- */
const luzes = $('[data-luzes]');
const nLuzes = innerWidth < 760 ? 22 : 42;
for (let i = 0; i < nLuzes; i++) {
  const t = i / (nLuzes - 1);
  const x = t * 100, y = 6 + Math.sin(t * Math.PI * 3) * 3 + (Math.abs(Math.sin(t * Math.PI * 3)) * 2);
  const l = document.createElement('i');
  l.style.cssText = `left:${x}%;top:${y}%;--d:${2.4 + (i % 5) * .5}s;--a:${(i % 7) * .35}s`;
  luzes.appendChild(l);
}
const natalWa = $('[data-natal-wa]');
function atualizarNatal() {
  const sel = $$('[data-natal] button[aria-pressed="true"]').map(b => b.dataset.prato);
  const txt = sel.length ? `Olá! Quero encomendar do cardápio de Natal: ${sel.join(', ')}. Podem me passar valores e prazos?` : 'Olá! Quero encomendar do cardápio de Natal.';
  natalWa.href = `https://wa.me/${WHATS}?text=${encodeURIComponent(txt)}`;
  natalWa.textContent = sel.length ? `Encomendar ${sel.length} ${sel.length > 1 ? 'pratos' : 'prato'}` : 'Encomendar a ceia';
}
$('[data-natal]').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  atualizarNatal();
});
if (!calmo) {
  gsap.from('.natal__lista li', { x: 60, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.natal__lista', start: 'top 80%' } });
}

/* ---------- História: 1992 ---------- */
if (!calmo) {
  gsap.fromTo('[data-ano] span', { scale: .72, backgroundPosition: '50% 20%' }, { scale: 1, backgroundPosition: '50% 80%', ease: 'none', scrollTrigger: { trigger: '.historia', start: 'top bottom', end: 'top 10%', scrub: true } });
  gsap.fromTo('.historia__f2', { yPercent: 18 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.historia__fotos', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------- Avaliações ---------- */
const frase = $('[data-destaque] p');
frase.innerHTML = frase.textContent.split(' ').map(p => `<span class="pal">${p}</span>`).join(' ');
if (!calmo) {
  gsap.to($$('.pal', frase), { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: frase, start: 'top 80%', end: 'bottom 40%', scrub: true } });
} else $$('.pal', frase).forEach(p => p.style.opacity = 1);
$$('[data-conta]').forEach(b => {
  if (calmo) return;
  const alvo = +b.dataset.conta, o = { v: 0 };
  gsap.to(o, { v: alvo, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 85%' }, onUpdate: () => { b.textContent = o.v.toFixed(1).replace('.', ','); } });
});

/* ---------- Rodapé ---------- */
if (!calmo) gsap.fromTo('[data-frase]', { xPercent: 8 }, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '.rodape', start: 'top bottom', end: 'bottom bottom', scrub: true } });

/* ---------- Pedido ---------- */
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(pedido)); } catch (e) { } };
const caixaPedido = $('#pedido'), lista = $('[data-itens]'), vazio = $('[data-vazio]'), totalEl = $('[data-total]'), form = $('[data-form]'), erro = $('[data-erro]');

function total() { return Object.entries(pedido).reduce((s, [id, q]) => s + (ITENS.get(id).preco || 0) * q, 0); }
function qtdTotal() { return Object.values(pedido).reduce((a, b) => a + b, 0); }
function marcarAdicionados() {
  $$('[data-add]:not([data-no-pedido])').forEach(b => {
    const q = pedido[b.dataset.add] || 0;
    b.classList.toggle('ok', q > 0);
    b.innerHTML = q ? `✓<span class="item__qtd">${q}</span>` : '+';
  });
}
function desenharPedido() {
  const ids = Object.keys(pedido);
  vazio.hidden = ids.length > 0;
  form.hidden = ids.length === 0;
  lista.innerHTML = ids.map(id => {
    const it = ITENS.get(id), q = pedido[id];
    return `<div class="p-item"><span class="p-item__nome">${it.nome}<small>${it.cat}</small></span><span class="p-item__preco">${it.preco == null ? 'a consultar' : reais(it.preco * q)}</span>
      <div class="p-item__qtd"><button type="button" data-menos="${id}" aria-label="Tirar um ${it.nome}">−</button><span aria-label="Quantidade">${q}</span><button type="button" data-add="${id}" data-no-pedido aria-label="Mais um ${it.nome}">+</button></div></div>`;
  }).join('');
  const temConsulta = ids.some(id => ITENS.get(id).preco == null);
  totalEl.innerHTML = reais(total()) + (temConsulta ? '<small>+ itens a consultar</small>' : '');
  $$('[data-contador]').forEach(c => c.textContent = qtdTotal());
  marcarAdicionados();
}
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]'), menos = e.target.closest('[data-menos]');
  if (add) {
    pedido[add.dataset.add] = (pedido[add.dataset.add] || 0) + 1;
    salvar(); desenharPedido();
    if (!add.dataset.noPedido) {
      topo.classList.remove('some');
      const t = $('.topo__pedido'); t.classList.remove('pulou'); void t.offsetWidth; t.classList.add('pulou');
      if (!calmo) voar(add);
    }
  }
  if (menos) {
    const id = menos.dataset.menos;
    if (--pedido[id] <= 0) delete pedido[id];
    salvar(); desenharPedido();
  }
});
function voar(origem) {
  const alvo = innerWidth > 760 ? $('.topo__pedido') : $('.barra-cel button');
  const a = origem.getBoundingClientRect(), b = alvo.getBoundingClientRect();
  const bola = document.createElement('span');
  bola.style.cssText = `position:fixed;z-index:120;left:${a.left + a.width / 2 - 7}px;top:${a.top + a.height / 2 - 7}px;width:14px;height:14px;border-radius:50%;background:var(--laranja);pointer-events:none`;
  document.body.appendChild(bola);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  gsap.timeline({ onComplete: () => bola.remove() })
    .to(bola, { x: dx, duration: .7, ease: 'power1.inOut' }, 0)
    .to(bola, { y: dy, duration: .7, ease: 'back.in(1.4)' }, 0)
    .to(bola, { scale: .4, opacity: .6, duration: .2 }, .5);
}

let focoAntes = null;
function abrirPedido() {
  focoAntes = document.activeElement;
  caixaPedido.hidden = false; lenis?.stop();
  desenharPedido();
  if (!calmo) {
    gsap.fromTo('.pedido__fundo', { opacity: 0 }, { opacity: 1, duration: .35 });
    gsap.fromTo('.pedido__painel', { xPercent: 100 }, { xPercent: 0, duration: .6, ease: 'expo.out' });
  }
  $('.pedido__fechar').focus();
}
function fecharPedido() {
  const fim = () => { caixaPedido.hidden = true; lenis?.start(); focoAntes?.focus?.(); };
  if (calmo) return fim();
  gsap.to('.pedido__fundo', { opacity: 0, duration: .3 });
  gsap.to('.pedido__painel', { xPercent: 100, duration: .4, ease: 'power3.in', onComplete: fim });
}
$$('[data-abrir-pedido]').forEach(b => b.addEventListener('click', abrirPedido));
$$('[data-fechar-pedido]').forEach(b => b.addEventListener('click', fecharPedido));
addEventListener('keydown', e => {
  if (caixaPedido.hidden) return;
  if (e.key === 'Escape') fecharPedido();
  if (e.key === 'Tab') {
    const f = $$('button, input, textarea, a[href]', caixaPedido).filter(n => !n.closest('[hidden]') && n.offsetParent);
    const p = f[0], u = f[f.length - 1];
    if (e.shiftKey && document.activeElement === p) { e.preventDefault(); u.focus(); }
    else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus(); }
  }
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form), nome = (d.get('nome') || '').trim();
  if (!nome) { erro.textContent = 'Diga seu nome para a loja saber de quem é o pedido.'; form.nome.focus(); return; }
  erro.textContent = '';
  const linhas = Object.entries(pedido).map(([id, q]) => { const it = ITENS.get(id); return `• ${q}x ${it.nome}${it.preco != null ? ` (${reais(it.preco * q)})` : ''}`; });
  const obs = (d.get('obs') || '').trim();
  const msg = `Olá! Sou ${nome} e quero fazer um pedido pelo site para retirar na loja ${d.get('loja')}:\n\n${linhas.join('\n')}\n\nTotal estimado: ${reais(total())}${Object.keys(pedido).some(id => ITENS.get(id).preco == null) ? ' + itens a consultar' : ''}${obs ? `\nObservação: ${obs}` : ''}\n\nPodem confirmar?`;
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
desenharPedido();

addEventListener('load', () => ScrollTrigger.refresh());
