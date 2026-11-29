import { SITE, SERVICES, SECTOR_PAGES, FAQ_HOME, ERPS } from './content.mjs';
import { icon, cta, orgLd, faqLd, faqBlock, ctaBand, pageShell, mini } from './lib.mjs';
import { calcManual } from './tools.mjs';

const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
const TAG = { distribucion: 'Pedidos de WhatsApp directo al ERP', ecommerce: 'Un solo stock en todos los canales', logistica: 'Documentos sin digitar, clientes informados', inmobiliaria: '−60% de tiempo de resolución en postventa', salud: 'Agenda llena y cero planillas', finanzas: 'Conciliación y cobranza automáticas' };

// Ficha «tu semana»: horas manuales hoy vs con automatización (ejemplo ilustrativo)
const WEEK = [['Responder consultas por WhatsApp', 14, 4], ['Digitar pedidos y facturas', 11, 3], ['Conciliar banco y cobrar', 9, 2], ['Revisar stock y hacer compras', 6, 2]];

export function homePage() {
  const totA = WEEK.reduce((s, r) => s + r[1], 0), totB = WEEK.reduce((s, r) => s + r[2], 0);
  const hero = `<section class="hero"><div class="wrap">
<div class="hero-copy">
<span class="eyebrow">Automatización con IA · Chile &amp; LATAM</span>
<h1>Menos trabajo manual. <span class="hl">Más margen.</span></h1>
<p class="sub">Diseñamos e implementamos agentes de IA y automatizaciones que <b>atienden clientes, toman pedidos, cobran, concilian y controlan tu inventario</b>. Conectados a tu ERP y a WhatsApp, sin cambiar tus sistemas.</p>
<div class="btn-row">${cta('Cotizar mi proyecto', { loc: 'hero' })}<a class="btn btn-ghost" href="#calculadora" data-track="hero_calc">Calcular cuánto me cuesta hoy</a></div>
<p class="micro"><span class="dot"></span><span>Conversación inicial de 15 min sin costo. Propuesta con alcance, plazo y valor cerrados.</span></p>
<ul class="pills"><li>${TICK}Implementación en 2 a 6 semanas</li><li>${TICK}Sin migrar tu ERP</li><li>${TICK}Medimos el antes y el después</li></ul>
</div>
<div class="ledger" data-ledger data-mode="manual" role="group" aria-label="Ejemplo: horas semanales antes y después de automatizar">
<div class="lg-top"><span class="mono">Una semana en tu operación</span><div class="sw" role="group" aria-label="Comparar"><button type="button" data-m="manual" aria-pressed="true">Hoy</button><button type="button" data-m="auto" aria-pressed="false">Con Strata</button></div></div>
<ul class="lg-rows">${WEEK.map(([t, a, b]) => `<li data-a="${a}" data-b="${b}"><span class="t">${t}</span><b class="h">${a} h</b><span class="bar"><i style="--w:${Math.round((a / 14) * 100)}%"></i></span></li>`).join('')}</ul>
<div class="lg-tot"><div><small>Horas manuales por semana</small><div class="tot" data-a="${totA}" data-b="${totB}">${totA} h</div></div><div class="gain"><small>Recuperas</small>−<span>${totA - totB}</span> h</div></div>
<p class="lg-note">Ejemplo ilustrativo de una empresa de 8 personas. Tu caso se mide contra tu línea base antes de implementar.</p>
</div>
</div></section>
<div class="ticker" aria-label="Sistemas con los que nos integramos"><div class="track">${[...ERPS, ...ERPS].map((e) => `<span>${e}</span>`).join('')}</div></div>`;

  const servicios = `<section class="sec" id="servicios"><div class="wrap">
<div class="sec-head"><span class="eyebrow">01 · Qué automatizamos</span><h2 class="h2">Lo que hoy hace tu equipo a mano, <em>lo hace un sistema.</em></h2><p class="lead">Elige el proceso que más tiempo te quita. Cada solución se conecta a tu ERP y se cotiza con alcance, plazo y valor cerrados.</p></div>
<div class="svc-list" data-svc>${SERVICES.map((s, i) => `<article class="svc-row${i === 0 ? ' on' : ''}"><button type="button" class="svc-h" aria-expanded="${i === 0}" aria-controls="sv-${i}"><span class="n">0${i + 1}</span><h3>${s.name}</h3><span class="plus" aria-hidden="true"></span></button>
<div class="svc-b" id="sv-${i}"><div><div class="svc-in"><p>${s.card}</p><span class="metric">${s.chip}</span><a class="go" href="/servicios/${s.slug}" data-track="service_click" data-loc="home-${s.slug}">Ver cómo funciona ${icon('arrow')}</a><div class="pv" aria-hidden="true">${mini(s.mini)}</div></div></div></div></article>`).join('')}</div>
</div></section>`;

  const resultados = `<section class="sec paper" id="resultados"><div class="wrap">
<div class="sec-head"><span class="eyebrow">02 · Resultados</span><h2 class="h2">Automatizar tiene que <em>mostrarse en tu margen.</em></h2><p class="lead">Esto logran empresas con procesos como los tuyos. En Strata medimos el antes para que el después se pueda comprobar.</p></div>
<div class="led">
<div class="rv"><div class="n g">−60%</div><p>de tiempo de resolución en postventa inmobiliaria</p><div class="s">Caso propio Strata Factory</div></div>
<div class="rv" style="--d:.07s"><div class="n g">10×</div><p>más rápido leyendo facturas y guías, con 95% de precisión</p><div class="s">Caso regional, 2026</div></div>
<div class="rv" style="--d:.14s"><div class="n g">−45%</div><p>de quiebres de stock en una distribuidora de +500 SKU</p><div class="s">Caso regional, 2026</div></div>
<div class="rv" style="--d:.21s"><div class="n g">70%</div><p>de las consultas resueltas sin intervención humana</p><div class="s">Caso regional, 2026</div></div>
</div>
<div class="btn-row" style="margin-top:36px">${cta('Quiero resultados así', { loc: 'resultados' })}</div>
<p class="note" style="margin-top:18px">Cifras de proyectos similares con su fuente. No son una promesa: cada resultado se mide contra tu línea base.</p>
</div></section>`;

  const calc = `<section class="sec" id="calculadora"><div class="wrap">${calcManual()}</div></section>`;

  const metodo = `<section class="sec paper" id="metodo"><div class="wrap">
<div class="sec-head"><span class="eyebrow">03 · Cómo trabajamos</span><h2 class="h2">De la conversación a la operación, <em>en semanas.</em></h2></div>
<div class="flow">${[['Conversamos 15 minutos', 'Nos cuentas qué proceso te quita tiempo. Sin costo ni compromiso.'], ['Medimos y cotizamos', 'Levantamos el proceso real y te entregamos una propuesta con alcance, plazo y valor cerrados.'], ['Implementamos', 'Sprints de 2 a 6 semanas sobre tu ERP, WhatsApp y planillas. Sin migrar nada.'], ['Operamos y medimos', 'Comparamos contra tu línea base y mantenemos todo funcionando.']].map(([t, p], i) => `<div class="fstep rv" style="--d:${i * 0.08}s"><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
<h3 class="subhead">Por qué empresas eligen Strata Factory</h3>
<div class="trust">${[['plug', 'Se conecta a tu ERP real', 'Defontana, Softland, Bsale, SAP, Odoo, Siigo, Alegra, CONTPAQi. Sin cambiar de sistema.'], ['trend', 'Resultados medidos', 'Medimos el proceso antes y después. No prometemos ahorros: los comprobamos contigo.'], ['doc', 'Valor y plazo cerrados', 'Cotización por escrito con alcance, plazo y criterios de aceptación. Sin sorpresas.'], ['eye', 'Una persona revisa lo dudoso', 'La IA resuelve lo repetitivo; lo complejo pasa a tu equipo, con todo registrado.'], ['building', 'Firma chilena', 'Constituida en Santiago, con facturación local y atención remota en LATAM.']].map(([ic, t, p], i) => `<div class="tcard rv" style="--d:${(i % 2) * 0.06}s"><span class="ic">${icon(ic)}</span><div><b>${t}</b><span>${p}</span></div></div>`).join('')}</div>
</div></section>`;

  const rubros = `<section class="sec" id="rubros"><div class="wrap">
<div class="sec-head"><span class="eyebrow">04 · Rubros</span><h2 class="h2">Hecho para empresas <em>como la tuya.</em></h2></div>
<div class="rl">${SECTOR_PAGES.map((s, i) => `<a class="rb rv" style="--d:${(i % 2) * 0.06}s" href="/casos/${s.slug}"><span class="tx"><b>${s.name}</b><small>${TAG[s.slug]}</small></span>${icon('arrow')}</a>`).join('')}
<a class="rb rv" href="https://wa.me/${SITE.wa}" data-open-form data-loc="rubro-otro" data-intro="Hola Strata Factory, mi rubro no está en la lista y quiero cotizar una automatización." data-need="otro"><span class="tx"><b>Otro rubro</b><small>Cuéntanos tu proceso y lo evaluamos</small></span>${icon('arrow')}</a></div>
</div></section>`;

  const faq = `<section class="sec paper" id="faq"><div class="wrap" style="max-width:900px"><div class="sec-head"><span class="eyebrow">05 · Preguntas frecuentes</span><h2 class="h2">Lo que preguntan <em>antes de cotizar.</em></h2></div>${faqBlock(FAQ_HOME)}</div></section>`;

  const final = ctaBand({ title: 'Cuéntanos qué proceso <em>te quita tiempo.</em>', need: '' });

  const ld = [orgLd(), { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, inLanguage: 'es-CL', publisher: { '@id': `${SITE.url}/#org` } },
    { '@type': 'WebPage', '@id': `${SITE.url}/#webpage`, url: `${SITE.url}/`, name: 'Automatización con IA para empresas en Chile y LATAM | Strata Factory', isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': `${SITE.url}/#org` }, dateModified: SITE.updated, inLanguage: 'es-CL' },
    faqLd(FAQ_HOME)];

  return pageShell({
    title: 'Automatización con IA para empresas en Chile y LATAM | Strata Factory',
    desc: 'Automatiza atención por WhatsApp, cobranza, inventario y postventa con IA conectada a tu ERP. Menos trabajo manual, más margen. Cotiza con Strata Factory.',
    path: '/', lang: 'es-CL', ld, home: true,
    body: hero + servicios + resultados + calc + metodo + rubros + faq + final,
  });
}
