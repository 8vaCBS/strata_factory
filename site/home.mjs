import { SITE, SERVICES, SECTOR_PAGES, FAQ_HOME, ERPS } from './content.mjs';
import { icon, cta, orgLd, faqLd, faqBlock, ctaBand, pageShell, mini, svc, DEFAULT_INTRO } from './lib.mjs';
import { calcManual } from './tools.mjs';

const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

const TAG = { distribucion: 'Pedidos de WhatsApp directo al ERP', ecommerce: 'Un solo stock en todos los canales', logistica: 'Documentos sin digitar, clientes informados', inmobiliaria: '−60% de tiempo de resolución en postventa', salud: 'Agenda llena y cero planillas', finanzas: 'Conciliación y cobranza automáticas' };

export function homePage() {
  const hero = `<section class="hero"><div class="wrap">
<div class="hero-copy">
<span class="chip"><span class="dot"></span>Automatización con IA · Chile y LATAM</span>
<h1>Menos trabajo manual. <span class="hl">Más margen.</span></h1>
<p class="sub">Diseñamos e implementamos agentes de IA y automatizaciones que <b>atienden clientes, toman pedidos, cobran, concilian y controlan tu inventario</b>. Conectados a tu ERP y a WhatsApp, sin cambiar tus sistemas.</p>
<div class="btn-row">${cta('Cotizar mi proyecto', { loc: 'hero' })}<a class="btn btn-ghost" href="#servicios" data-track="hero_services">Ver qué automatizamos</a></div>
<p class="micro"><span class="dot"></span>Conversación de 15 min sin costo · Propuesta con alcance, plazo y valor cerrados</p>
<ul class="pills"><li>${TICK}Implementación en 2 a 6 semanas</li><li>${TICK}Sin migrar tu ERP</li><li>${TICK}Medimos el antes y el después</li></ul>
</div>
<div class="stage" aria-hidden="false">
<div class="phone" role="img" aria-label="Ejemplo: un agente de IA toma un pedido por WhatsApp y lo ingresa al ERP">
<div class="ph-top"><span class="av">S</span><div><b>Pedidos · Tu empresa</b><small>Agente de IA · en línea</small></div></div>
<div class="msgs">
<div class="m in" style="--t:.5s">Hola, necesito 20 cajas del SKU 4410 para mañana</div>
<div class="m out" style="--t:1.7s">¡Hola Marcela! Hay stock ${TICK} Confirmo el pedido #4821 con despacho mañana 10:00. ¿Lo cargo a tu cuenta?</div>
<div class="m in" style="--t:3.1s">Sí, por favor</div>
<div class="m out" style="--t:4.2s">Listo ${TICK} Factura emitida y cobro programado a 30 días.</div>
</div><div class="ph-foot">Ejemplo ilustrativo</div></div>
<div class="fl f1" style="--t:2.6s"><span>${icon('building')}</span><div><b>ERP actualizado</b><small>Pedido #4821 ingresado</small></div></div>
<div class="fl f2" style="--t:4.6s"><span>${icon('box')}</span><div><b>Stock sincronizado</b><small>Shopify · MercadoLibre · bodega</small></div></div>
<div class="fl f3" style="--t:5.4s"><span>${icon('clock')}</span><div><b>0 horas digitando</b><small>Todo registrado solo</small></div></div>
</div></div></section>
<div class="ticker" aria-label="Sistemas con los que nos integramos"><p class="lab">Trabajamos sobre lo que ya usas</p><div class="track">${[...ERPS, ...ERPS].map((e) => `<span>${e}</span>`).join('')}</div></div>`;

  const big = ['whatsapp', 'cobranza', 'inventario', 'postventa', 'documentos', 'erp'];
  const spans = ['s3', 's3', 's2', 's2', 's2', 's6 wide'];
  const bento = `<section class="sec bone" id="servicios"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Qué automatizamos</span><h2 class="h2">Lo que hoy hace tu equipo a mano, <em>lo hace un sistema.</em></h2><p class="lead">Elige el proceso que más tiempo te quita. Cada solución se conecta a tu ERP y se cotiza con alcance, plazo y valor cerrados.</p></div>
<div class="bento">${['agentes-whatsapp-ia', 'cobranza-conciliacion-automatica', 'inventario-compras-automatizado', 'postventa-operaciones', 'documentos-backoffice', 'integracion-erp-ia'].map((slug, i) => {
    const s = svc(slug);
    return `<a class="bc ${spans[i]} rv" style="--d:${(i % 3) * 0.07}s" href="/servicios/${s.slug}" data-track="service_click" data-loc="home-${s.slug}"><div class="bt"><span class="ic">${icon(s.icon)}</span><i class="chipx">${s.chip}</i></div><h3>${s.name}</h3><p>${s.card}</p><div class="bm">${mini(s.mini)}</div><span class="go">Ver cómo funciona ${icon('arrow')}</span></a>`;
  }).join('')}</div>
<h3 class="subhead">También resolvemos</h3>
<div class="also">${['rescate-chatbots-automatizaciones', 'ahorro-costos-whatsapp-ia', 'ia-segura-empresas'].map((slug) => { const s = svc(slug); return `<a class="ac rv" href="/servicios/${s.slug}"><span class="ic">${icon(s.icon)}</span><span><b>${s.name}</b><small>${s.card}</small></span>${icon('arrow')}</a>`; }).join('')}</div>
</div></section>`;

  const resultados = `<section class="sec dark" id="resultados"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Resultados</span><h2 class="h2">Automatizar tiene que <em>mostrarse en tu margen.</em></h2><p class="lead">Esto logran empresas con procesos como los tuyos. En Strata medimos el antes para que el después se pueda comprobar.</p></div>
<div class="res-grid dk">
<div class="rc rv"><div class="n g">−60%</div><p>de tiempo de resolución en postventa inmobiliaria</p><div class="s">Caso propio Strata Factory</div></div>
<div class="rc rv" style="--d:.07s"><div class="n g">10×</div><p>más rápido leyendo facturas y guías, con 95% de precisión</p><div class="s">Caso regional, 2026</div></div>
<div class="rc rv" style="--d:.14s"><div class="n g">−45%</div><p>de quiebres de stock en una distribuidora de +500 SKU</p><div class="s">Caso regional, 2026</div></div>
<div class="rc rv" style="--d:.21s"><div class="n g">70%</div><p>de las consultas resueltas sin intervención humana</p><div class="s">Caso regional, 2026</div></div>
</div>
<div class="btn-row" style="margin-top:34px">${cta('Quiero resultados así', { loc: 'resultados' })}</div>
<p class="note" style="margin-top:16px;color:var(--mute)">Cifras de proyectos similares con su fuente. No son una promesa: cada resultado se mide contra tu línea base.</p>
</div></section>`;

  const calc = `<section class="sec bone" id="calculadora"><div class="wrap">${calcManual()}</div></section>`;

  const metodo = `<section class="sec" id="metodo"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Cómo trabajamos</span><h2 class="h2">De la conversación a la operación, <em>en semanas.</em></h2></div>
<div class="flow">${[['Conversamos 15 minutos', 'Nos cuentas qué proceso te quita tiempo. Sin costo ni compromiso.'], ['Medimos y cotizamos', 'Levantamos el proceso real y te entregamos una propuesta con alcance, plazo y valor cerrados.'], ['Implementamos', 'Sprints de 2 a 6 semanas sobre tu ERP, WhatsApp y planillas. Sin migrar nada.'], ['Operamos y medimos', 'Comparamos contra tu línea base y mantenemos todo funcionando.']].map(([t, p], i) => `<div class="fstep rv" style="--d:${i * 0.08}s"><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
<h3 class="subhead" style="margin-top:56px">Por qué empresas eligen Strata Factory</h3>
<div class="trust">${[['plug', 'Se conecta a tu ERP real', 'Defontana, Softland, Bsale, SAP, Odoo, Siigo, Alegra, CONTPAQi. Sin cambiar de sistema.'], ['chart', 'Resultados medidos', 'Medimos el proceso antes y después. No prometemos ahorros: los comprobamos contigo.'], ['doc', 'Valor y plazo cerrados', 'Cotización por escrito con alcance, plazo y criterios de aceptación. Sin sorpresas.'], ['eye', 'Una persona revisa lo dudoso', 'La IA resuelve lo repetitivo; lo complejo pasa a tu equipo, con todo registrado.'], ['building', 'Firma chilena', 'Constituida en Santiago, con facturación local y atención remota en LATAM.']].map(([ic, t, p], i) => `<div class="tcard rv" style="--d:${(i % 2) * 0.06}s"><span class="ic">${icon(ic === 'chart' ? 'trend' : ic)}</span><div><b>${t}</b><span>${p}</span></div></div>`).join('')}</div>
</div></section>`;

  const rubros = `<section class="sec bone" id="rubros"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Rubros</span><h2 class="h2">Hecho para empresas <em>como la tuya.</em></h2></div>
<div class="rub">${SECTOR_PAGES.map((s, i) => `<a class="rb rv" style="--d:${(i % 3) * 0.06}s" href="/casos/${s.slug}"><span class="ic">${icon(s.icon)}</span><span class="tx"><b>${s.name}</b><small>${TAG[s.slug]}</small></span>${icon('arrow')}</a>`).join('')}
<a class="rb other rv" href="https://wa.me/${SITE.wa}" data-open-form data-loc="rubro-otro" data-intro="Hola Strata Factory, mi rubro no está en la lista y quiero cotizar una automatización." data-need="otro"><span class="ic">${icon('plus')}</span><span class="tx"><b>Otro rubro</b><small>Cuéntanos tu proceso y lo evaluamos</small></span>${icon('arrow')}</a></div>
</div></section>`;

  const faq = `<section class="sec" id="faq"><div class="wrap" style="max-width:860px"><div class="sec-head"><span class="eyebrow">Preguntas frecuentes</span><h2 class="h2">Lo que preguntan <em>antes de cotizar.</em></h2></div>${faqBlock(FAQ_HOME)}</div></section>`;

  const final = ctaBand({ title: 'Cuéntanos qué proceso <em>te quita tiempo.</em>', need: '' });

  const ld = [orgLd(), { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, inLanguage: 'es-CL', publisher: { '@id': `${SITE.url}/#org` } },
    { '@type': 'WebPage', '@id': `${SITE.url}/#webpage`, url: `${SITE.url}/`, name: 'Automatización con IA para empresas en Chile y LATAM | Strata Factory', isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': `${SITE.url}/#org` }, dateModified: SITE.updated, inLanguage: 'es-CL' },
    faqLd(FAQ_HOME)];

  return pageShell({
    title: 'Automatización con IA para empresas en Chile y LATAM | Strata Factory',
    desc: 'Automatiza atención por WhatsApp, cobranza, inventario y postventa con IA conectada a tu ERP. Menos trabajo manual, más margen. Cotiza con Strata Factory.',
    path: '/', lang: 'es-CL', ld, home: true,
    body: hero + bento + resultados + calc + metodo + rubros + faq + final,
  });
}
