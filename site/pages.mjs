import { SITE, SERVICES, SECTOR_PAGES, COUNTRY_PAGES } from './content.mjs';
import { strip, icon, cta, orgLd, faqLd, breadcrumbLd, faqBlock, relatedLinks, resultCards, crumbs, ctaBand, pageShell, mini, svc } from './lib.mjs';

const H = (eyebrow, h2, lead = '') => `<div class="sec-head"><span class="eyebrow">${eyebrow}</span><h2 class="h2">${h2}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const steps = (arr) => `<ol class="tl2">${arr.map(([t, d]) => `<li class="rv"><b>${t}</b><span>${d}</span></li>`).join('')}</ol>`;
const checks = (arr) => `<ul class="checks">${arr.map((t) => `<li class="rv">${icon('check')}<span>${t}</span></li>`).join('')}</ul>`;
const chipsRow = (arr) => `<div class="chips">${arr.map((e) => `<span class="chip light">${e}</span>`).join('')}</div>`;
const doCards = (arr, ic = ['scan', 'plug', 'shield', 'doc']) => `<div class="grid2 grid4">${arr.map(([t, d], i) => `<div class="card rv" style="--d:${i * 0.06}s"><span class="ic">${icon(ic[i % 4])}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;

function hero({ trail, h1, answer, need, loc, intro, visual = '' }) {
  return `<section class="ph"><div class="wrap ph-grid"><div>${crumbs(trail)}<h1>${h1}</h1>
<p class="answer"><b>En corto</b>${answer}</p>
<div class="btn-row">${cta('Cotizar este proyecto', { need, loc, intro })}</div>
<p class="upd">Conversación inicial de 15 min sin costo · Propuesta con alcance, plazo y valor cerrados</p></div>
${visual ? `<div class="ph-vis" aria-hidden="true">${visual}</div>` : ''}</div></section>`;
}

// ---------------------------------------------------------------- Servicio
export function servicePage(s) {
  const path = `/servicios/${s.slug}`;
  const trail = [['Inicio', '/'], ['Servicios', '/#servicios'], [s.name, path]];
  const intro = `Hola Strata Factory, quiero cotizar: ${s.name}.`;
  const tariffs = s.tariffs ? `<section class="sec bone"><div class="wrap">${H('Tarifas de Meta', 'Cuánto cobra WhatsApp <em>por mensaje</em>', 'Valores por mensaje entregado, vigentes desde el 1 de octubre de 2026.')}<div class="tbl-w"><table><thead><tr><th>País</th><th>USD por mensaje</th></tr></thead><tbody>${s.tariffs.map(([p, v]) => `<tr><td><b>${p}</b></td><td>${v}</td></tr>`).join('')}</tbody></table></div></div></section>` : '';
  const body = `${hero({ trail, h1: s.h1, answer: s.answer, need: s.need, loc: `serv-${s.slug}`, intro, visual: `<div class="ph-ui">${mini(s.mini)}</div>` })}
<section class="sec bone"><div class="wrap">${H('¿Te pasa esto?', 'Si te suena familiar, <em>esto es para ti</em>')}${checks(s.who)}</div></section>
<section class="sec"><div class="wrap">${H('Qué hacemos por ti', 'Lo que <em>recibes</em>')}${doCards(s.does)}</div></section>
<section class="sec dark"><div class="wrap">${H('Resultados de referencia', 'Lo que logran empresas <em>como la tuya</em>', 'Cifras de proyectos y estudios similares, con su fuente. Cada resultado se mide contra tu línea base.')}${resultCards(s.results, true)}<div class="btn-row" style="margin-top:30px">${cta('Quiero esto en mi empresa', { need: s.need, loc: `res-${s.slug}`, intro })}</div></div></section>
${tariffs}
<section class="sec ${s.tariffs ? '' : 'bone'}"><div class="wrap"><div class="split"><div>${H('Cómo funciona', 'En cuatro pasos, <em>sin sorpresas</em>')}<h3 class="subhead" style="margin-top:34px">Se conecta con</h3><div style="margin-top:14px">${chipsRow(s.connects)}</div></div>${steps(s.steps)}</div></div></section>
<section class="sec ${s.tariffs ? 'bone' : ''}"><div class="wrap" style="max-width:860px">${H('Preguntas frecuentes', 'Antes de <em>cotizar</em>')}${faqBlock(s.faq)}</div></section>
<section class="sec ${s.tariffs ? '' : 'bone'}"><div class="wrap">${H('Sigue explorando', 'Soluciones <em>que se combinan</em>')}${relatedLinks(s.related)}</div></section>
${ctaBand({ title: `Cotiza <em>${s.name.toLowerCase()}</em>`, need: s.need })}`;
  const ld = [orgLd(), breadcrumbLd(trail.map(([n, u]) => [n, u.replace('#servicios', '')])),
    { '@type': 'Service', '@id': `${SITE.url}${path}#service`, name: s.name, serviceType: s.name, description: strip(s.answer), url: `${SITE.url}${path}`, provider: { '@id': `${SITE.url}/#org` }, areaServed: ['Chile', 'Perú', 'Colombia', 'México', 'Ecuador', 'Costa Rica', 'Panamá'].map((n) => ({ '@type': 'Country', name: n })) },
    { '@type': 'WebPage', url: `${SITE.url}${path}`, name: s.title, dateModified: SITE.updated, inLanguage: 'es-CL', isPartOf: { '@id': `${SITE.url}/#website` } },
    faqLd(s.faq)];
  return { path, html: pageShell({ title: s.title, desc: s.desc, path, lang: 'es-CL', ld, body }) };
}

// ---------------------------------------------------------------- Rubro
export function sectorPage(s) {
  const path = `/casos/${s.slug}`;
  const trail = [['Inicio', '/'], ['Rubros', '/#rubros'], [s.name, path]];
  const intro = `Hola Strata Factory, soy del rubro ${s.name.toLowerCase()} y quiero cotizar una automatización.`;
  const body = `${hero({ trail, h1: s.h1, answer: s.answer, need: 'otro', loc: `rubro-${s.slug}`, intro })}
<section class="sec bone"><div class="wrap">${H('Lo que duele hoy', 'Problemas que <em>vemos en tu rubro</em>')}${checks(s.pain)}</div></section>
<section class="sec"><div class="wrap">${H('La solución', 'Tres piezas, <em>un solo flujo</em>')}<div class="grid2 grid3">${s.flow.map(([t, d], i) => `<div class="card rv" style="--d:${i * 0.07}s"><span class="ic">${icon(['chat', 'plug', 'doc'][i])}</span><h3>0${i + 1} · ${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="sec dark"><div class="wrap">${H('Resultados de referencia', 'Lo que logran <em>empresas de tu rubro</em>', 'Los casos propios están marcados. Las demás son referencias con su fuente, no promesas: medimos contra tu línea base.')}${resultCards(s.results, true)}<div class="btn-row" style="margin-top:30px">${cta('Cotizar para mi empresa', { need: 'otro', loc: `res-${s.slug}`, intro })}</div></div></section>
<section class="sec bone"><div class="wrap">${H('Qué implementamos', 'Soluciones <em>para tu rubro</em>')}${relatedLinks(s.services)}</div></section>
<section class="sec"><div class="wrap" style="max-width:860px">${H('Preguntas frecuentes', 'Sobre <em>tu rubro</em>')}${faqBlock(s.faq)}</div></section>
${ctaBand({ title: `¿Es tu caso? <em>Cotiza hoy.</em>`, need: '' })}`;
  const ld = [orgLd(), breadcrumbLd(trail.map(([n, u]) => [n, u.replace('#rubros', '')])),
    { '@type': 'Service', name: `Automatización con IA para ${s.name.toLowerCase()}`, serviceType: 'Automatización con IA', description: strip(s.answer), provider: { '@id': `${SITE.url}/#org` }, url: `${SITE.url}${path}`, areaServed: { '@type': 'Place', name: 'Latinoamérica' } },
    { '@type': 'WebPage', url: `${SITE.url}${path}`, name: s.title, dateModified: SITE.updated, inLanguage: 'es-CL' },
    faqLd(s.faq)];
  return { path, html: pageShell({ title: s.title, desc: s.desc, path, lang: 'es-CL', ld, body, rubro: s.slug === 'distribucion' ? 'distribucion' : s.slug }) };
}

// ---------------------------------------------------------------- País
export function countryPage(key) {
  const c = COUNTRY_PAGES[key];
  const path = `/${key}`;
  const trail = [['Inicio', '/'], [`Automatización en ${c.name}`, path]];
  const intro = `Hola Strata Factory, soy de ${c.name} y quiero cotizar una automatización con IA.`;
  const body = `${hero({ trail, h1: c.h1, answer: c.answer, need: c.need, loc: `pais-${key}`, intro })}
<section class="sec bone"><div class="wrap"><div class="callout rv">${icon('bolt')}<p>${c.hook}</p></div></div></section>
<section class="sec"><div class="wrap">${H('Qué automatizamos', `Soluciones para empresas en <em>${c.name}</em>`)}<div class="also big">${c.services.map((slug) => { const s = svc(slug); return `<a class="ac rv" href="/servicios/${s.slug}"><span class="ic">${icon(s.icon)}</span><span><b>${s.name}</b><small>${s.card}</small></span>${icon('arrow')}</a>`; }).join('')}</div></div></section>
<section class="sec bone"><div class="wrap">${H('Tu stack', `Nos conectamos a lo que ya usas en <em>${c.name}</em>`)}<div style="margin-top:22px">${chipsRow(c.erp)}</div></div></section>
<section class="sec dark"><div class="wrap">${H('Cómo trabajamos', 'De la conversación a la operación, <em>en semanas</em>')}<div class="flow">${[['Conversamos 15 minutos', 'Sin costo ni compromiso.'], ['Medimos y cotizamos', 'Propuesta con alcance, plazo y valor cerrados.'], ['Implementamos', 'Sprints de 2 a 6 semanas, de forma remota.'], ['Operamos y medimos', 'Contra tu línea base.']].map(([t, p], i) => `<div class="fstep rv dk" style="--d:${i * 0.08}s"><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap" style="max-width:860px">${H('Preguntas frecuentes', `Automatización en <em>${c.name}</em>`)}${faqBlock(c.faq)}</div></section>
${ctaBand({ title: `Automatiza tu empresa en <em>${c.name}</em>`, need: c.need })}`;
  const ld = [orgLd(), breadcrumbLd(trail),
    { '@type': 'Service', name: `Automatización con IA para empresas en ${c.name}`, serviceType: 'Automatización con IA', description: strip(c.answer), provider: { '@id': `${SITE.url}/#org` }, areaServed: { '@type': 'Country', name: c.name }, url: `${SITE.url}${path}` },
    { '@type': 'WebPage', url: `${SITE.url}${path}`, name: c.title, dateModified: SITE.updated, inLanguage: c.lang },
    faqLd(c.faq)];
  return { path, html: pageShell({ title: c.title, desc: c.desc, path, lang: c.lang, ld, body }) };
}

// ---------------------------------------------------------------- Legales y 404
export function privacyPage() {
  const path = '/privacidad';
  const trail = [['Inicio', '/'], ['Política de privacidad', path]];
  const p = (t, b) => `<h2>${t}</h2>${b}`;
  const body = `<section class="ph"><div class="wrap"><ol class="crumbs"><li><a href="/">Inicio</a></li><li><span>Política de privacidad</span></li></ol><h1>Política de <em>privacidad</em></h1><p class="answer"><b>En corto</b>Explicamos qué datos recopilamos cuando nos contactas desde este sitio, para qué los usamos y cómo puedes pedirnos acceder a ellos, corregirlos o eliminarlos.</p><p class="upd">Última actualización: ${SITE.updatedHuman}</p></div></section>
<section class="sec bone"><div class="wrap"><div class="prose">
${p('Quién es responsable', `<p>Strata Factory, con base en Santiago, Chile. Puedes contactarnos en <a class="link" href="mailto:${SITE.email}">${SITE.email}</a>.</p>`)}
${p('Qué datos recopilamos', '<ul><li>Los que nos entregas en el formulario previo a WhatsApp: nombre, número de WhatsApp, correo (opcional), qué quieres automatizar y, si usas la calculadora, el resultado que obtuviste.</li><li><b>Datos de origen de la visita:</b> página desde la que llegaste, sitio de referencia, país estimado y parámetros de campañas (UTM), para saber qué canal nos trajo tu consulta.</li><li><b>Datos de navegación agregados</b>, mediante Google Analytics, para medir visitas y uso del sitio.</li></ul>')}
${p('Para qué los usamos', '<p>Solo para responder tu solicitud, contactarte por WhatsApp o correo y, si decides trabajar con nosotros, gestionar esa relación comercial. No vendemos tus datos.</p>')}
${p('Con quién los compartimos', '<ul><li><b>Google:</b> almacenamiento de las solicitudes (Google Sheets y Apps Script) y analítica web (Google Analytics).</li><li><b>WhatsApp (Meta):</b> cuando continúas la conversación por ese canal, aplican también sus propias condiciones.</li><li><b>Vercel:</b> alojamiento del sitio.</li></ul><p>Estos servicios pueden procesar datos fuera de Chile.</p>')}
${p('Cuánto tiempo los conservamos', '<p>Solo el tiempo necesario para responder tu solicitud y gestionar una eventual relación comercial. Puedes pedir su eliminación en cualquier momento.</p>')}
${p('Tus derechos', `<p>Puedes pedirnos acceder a tus datos, rectificarlos, eliminarlos u oponerte a su uso, conforme a la normativa chilena de protección de datos personales. Escríbenos a <a class="link" href="mailto:${SITE.email}">${SITE.email}</a> indicando tu nombre y el número o correo que nos entregaste; respondemos por el mismo medio.</p>`)}
${p('Cookies y analítica', '<p>Google Analytics puede usar cookies para medir el uso del sitio de forma agregada. Puedes bloquearlas desde la configuración de tu navegador sin perder acceso al contenido.</p>')}
${p('Cambios en esta política', '<p>Si la modificamos, publicaremos la versión nueva en esta página con su fecha de actualización.</p>')}
</div></div></section>`;
  return { path, html: pageShell({ title: 'Política de privacidad | Strata Factory', desc: 'Qué datos recopila Strata Factory desde este sitio, para qué los usa y cómo ejercer tus derechos de acceso, rectificación, eliminación y oposición.', path, lang: 'es-CL', ld: [orgLd(), breadcrumbLd(trail)], body }) };
}

export function notFoundPage() {
  const body = `<section class="ph" style="min-height:70vh;display:grid;align-items:center"><div class="wrap"><h1>Esta página <em>no existe</em></h1><p class="answer"><b>Error 404</b>Puede que el enlace haya cambiado. Vuelve al inicio o cuéntanos qué buscabas.</p><div class="btn-row"><a class="btn btn-red" href="/">Ir al inicio</a>${cta('Cotizar por WhatsApp', { loc: '404' })}</div></div></section>`;
  return { path: '/404', html: pageShell({ title: 'Página no encontrada | Strata Factory', desc: 'La página que buscas no existe.', path: '/404', lang: 'es-CL', ld: [orgLd()], body, noindex: true }) };
}
