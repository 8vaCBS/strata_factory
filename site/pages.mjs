import { SITE, SERVICES, SECTOR_PAGES, COUNTRY_PAGES, GUIDES, TOOLS } from './content.mjs';
import { esc, strip, icon, cta, orgLd, faqLd, breadcrumbLd, faqBlock, relatedLinks, kpiGrid, pageHero, ctaBand, pageShell, waLink } from './lib.mjs';
import { toolMarkup } from './tools.mjs';

const H = (eyebrow, h2, lead = '') => `<div class="sec-head"><span class="eyebrow">${eyebrow}</span><h2 class="h2">${h2}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const steps = (arr) => `<ol class="tl2">${arr.map(([t, d]) => `<li class="rv"><b>${t}</b><span>${d}</span></li>`).join('')}</ol>`;
const checks = (arr, good = false) => `<ul class="checks ${good ? 'good' : ''}">${arr.map((t) => `<li class="rv">${icon('check')}<span>${t}</span></li>`).join('')}</ul>`;
const cards = (arr) => `<div class="grid2 grid3">${arr.map(([t, d], i) => `<div class="card rv" style="--d:${i * 0.06}s"><span class="ic">${icon(['scan', 'chart', 'plug', 'doc'][i % 4])}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;
const srv = (slug) => SERVICES.find((s) => s.slug === slug);

// ---------------------------------------------------------------- Servicio
export function servicePage(s) {
  const path = `/servicios/${s.slug}`;
  const trail = [['Inicio', '/'], ['Servicios', '/#soluciones'], [s.name, path]];
  const intro = `Hola Strata Factory, quiero conversar sobre ${s.name}.`;
  const extra = s.tool ? `<a class="btn btn-ghost" href="/herramientas/${s.tool}">Usar la calculadora</a>` : '';
  const body = `${pageHero({ trail, h1: s.h1, answer: s.answer, need: s.need, loc: `serv-${s.slug}`, intro, extra })}
<section class="sec bone"><div class="wrap">${H('Síntomas', 'Esto te suena <em>familiar</em>')}${checks(s.who)}</div></section>
<section class="sec dark"><div class="wrap">${H('Qué entregamos', 'Cuatro <em>entregables</em>, escritos antes de partir')}<div class="grid2 grid3">${s.delivers.map(([t, d], i) => `<div class="card rv" style="--d:${i * 0.06}s"><span class="ic">${icon(['scan', 'plug', 'shield', 'doc'][i % 4])}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${H('Las cifras', 'El mercado lo <em>confirma</em>')}${kpiGrid(s.kpis)}</div></section>
<section class="sec bone"><div class="wrap"><div class="split"><div>${H('Cómo funciona', 'Cuatro pasos, <em>sin sorpresas</em>')}</div>${steps(s.steps)}</div></div></section>
<section class="sec"><div class="wrap" style="max-width:860px">${H('Preguntas frecuentes', 'Antes de <em>escribirnos</em>')}${faqBlock(s.faq)}</div></section>
<section class="sec bone"><div class="wrap">${H('Siguiente paso', 'Sigue <em>explorando</em>')}${relatedLinks(s.related)}</div></section>
${ctaBand({ title: `Hablemos de <em>${esc(s.name.toLowerCase())}</em>`, need: s.need })}`;
  const ld = [orgLd(), breadcrumbLd(trail.map(([n, u]) => [n, u.replace('#soluciones', '')])),
    { '@type': 'Service', '@id': `${SITE.url}${path}#service`, name: s.name, serviceType: s.name, description: strip(s.answer), url: `${SITE.url}${path}`, provider: { '@id': `${SITE.url}/#org` }, areaServed: ['Chile', 'Perú', 'Colombia', 'México', 'Ecuador', 'Costa Rica', 'Panamá'].map((n) => ({ '@type': 'Country', name: n })) },
    { '@type': 'WebPage', url: `${SITE.url}${path}`, name: s.title, dateModified: SITE.updated, inLanguage: 'es-CL', isPartOf: { '@id': `${SITE.url}/#website` } },
    faqLd(s.faq)];
  return { path, html: pageShell({ title: s.title, desc: s.desc, path, lang: 'es-CL', ld, body }) };
}

// ---------------------------------------------------------------- Caso / sector
export function sectorPage(s) {
  const path = `/casos/${s.slug}`;
  const trail = [['Inicio', '/'], ['Casos', '/#sectores'], [s.short, path]];
  const intro = `Hola Strata Factory, quiero evaluar el caso de ${s.short} en mi empresa.`;
  const body = `${pageHero({ trail, h1: s.h1, answer: s.answer, need: 'diagnostico', loc: `caso-${s.slug}`, intro })}
<section class="sec bone"><div class="wrap">${H('El problema operativo', 'Lo que <em>duele</em> hoy')}${checks(s.pain)}</div></section>
<section class="sec dark"><div class="wrap">${H('La arquitectura', 'Tres piezas, <em>un flujo</em>')}<div class="grid2 grid3">${s.flow.map(([t, d], i) => `<div class="card rv" style="--d:${i * 0.07}s"><span class="ic">${icon(['scan', 'plug', 'doc'][i])}</span><h3>0${i + 1} · ${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${H('Evidencia', 'Cifras <em>con fuente</em>', 'Los casos propios están marcados. Las demás son referencias del mercado, no promesas: cada resultado se mide contra tu línea base.')}${kpiGrid(s.ev)}</div></section>
<section class="sec bone"><div class="wrap">${H('Cómo medimos', 'Indicadores <em>de este caso</em>', 'No publicamos porcentajes genéricos: fijamos una línea base en tu operación y comparamos contra ella tras el despliegue.')}<div class="grid2">${s.measure.map(([t, d]) => `<div class="card rv"><span class="ic">${icon('chart')}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap" style="max-width:860px">${H('Preguntas frecuentes', 'Sobre <em>este caso</em>')}${faqBlock(s.faq)}</div></section>
<section class="sec bone"><div class="wrap">${H('Relacionado', 'Servicios y casos <em>vinculados</em>')}${relatedLinks(s.related)}</div></section>
${ctaBand({ title: `¿Es tu caso? <em>Evaluémoslo.</em>`, need: 'diagnostico' })}`;
  const ld = [orgLd(), breadcrumbLd(trail.map(([n, u]) => [n, u.replace('#sectores', '')])),
    { '@type': 'Article', headline: strip(s.h1), description: s.desc, author: { '@id': `${SITE.url}/#org` }, publisher: { '@id': `${SITE.url}/#org` }, datePublished: SITE.updated, dateModified: SITE.updated, mainEntityOfPage: `${SITE.url}${path}`, inLanguage: 'es-CL', image: `${SITE.url}/assets/og.jpg` },
    faqLd(s.faq)];
  return { path, html: pageShell({ title: s.title, desc: s.desc, path, lang: 'es-CL', ld, body, rubro: s.rubro }) };
}

// ---------------------------------------------------------------- País
export function countryPage(key) {
  const c = COUNTRY_PAGES[key];
  const path = `/${key}`;
  const trail = [['Inicio', '/'], [`Empresas en ${c.name}`, path]];
  const intro = `Hola Strata Factory, soy de ${c.name} y quiero conversar sobre IA para mi empresa.`;
  const body = `${pageHero({ trail, h1: c.h1, answer: c.answer, need: c.need, loc: `pais-${key}`, intro })}
<section class="sec"><div class="wrap">${H(`${c.name} en cifras`, 'El contexto <em>local</em>')}${kpiGrid(c.kpis)}</div></section>
<section class="sec dark"><div class="wrap">${H('Por dónde empezamos', `Cuatro puertas de entrada en <em>${c.name}</em>`)}<div class="grid2 grid4">${c.hooks.map(([t, d, h], i) => `<a class="card rv" href="${h}" style="--d:${i * 0.06}s;text-decoration:none;display:block"><span class="ic">${icon(['scan', 'shield', 'plug', 'coin'][i % 4])}</span><h3>${t}</h3><p>${d}</p></a>`).join('')}</div></div></section>
<section class="sec bone"><div class="wrap"><div class="split"><div>${H('Sistemas', 'Nos conectamos a <em>tu stack local</em>')}<div class="chips" style="margin-top:20px">${c.erp.map((e) => `<span class="chip light">${e}</span>`).join('')}</div></div><div>${H('Cofinanciamiento', 'Parte la <em>cofinancia</em> el Estado')}<p class="lead">${c.fin}</p></div></div></div></section>
<section class="sec"><div class="wrap" style="max-width:860px">${H('Preguntas frecuentes', `IA en <em>${c.name}</em>`)}${faqBlock(c.faq)}</div></section>
<section class="sec bone"><div class="wrap">${H('Explora', 'Servicios <em>recomendados</em>')}${relatedLinks(c.related)}</div></section>
${ctaBand({ title: `IA que funciona en <em>${c.name}</em>`, need: c.need })}`;
  const ld = [orgLd(), breadcrumbLd(trail),
    { '@type': 'Service', name: `IA operativa para empresas en ${c.name}`, serviceType: 'Ingeniería de IA operativa', description: strip(c.answer), provider: { '@id': `${SITE.url}/#org` }, areaServed: { '@type': 'Country', name: c.name }, url: `${SITE.url}${path}` },
    { '@type': 'WebPage', url: `${SITE.url}${path}`, name: c.title, dateModified: SITE.updated, inLanguage: c.lang },
    faqLd(c.faq)];
  return { path, html: pageShell({ title: c.title, desc: c.desc, path, lang: c.lang, ld, body }) };
}

// ---------------------------------------------------------------- Guía
export function guidePage(g) {
  const path = `/guias/${g.slug}`;
  const trail = [['Inicio', '/'], ['Guías', path], [strip(g.h1).replace(/:.*$/, ''), path]].filter((x, i, a) => i !== 1);
  const intro = 'Hola Strata Factory, leí su guía y quiero conversar sobre mi caso.';
  const sections = g.sections.map((s) => `<div class="rv"><h2>${s.h}</h2>${s.p ? `<p>${s.p}</p>` : ''}${s.ul ? `<ul>${s.ul.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}</div>`).join('');
  const table = g.table ? `<div class="rv" style="margin-top:30px"><div class="tbl-w"><table><thead><tr>${g.table.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${g.table.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<td><b>${c}</b></td>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</tbody></table></div></div>` : '';
  const extra = g.tool ? `<a class="btn btn-ghost" href="/herramientas/${g.tool}">Calcular mi costo</a>` : '';
  const body = `${pageHero({ trail, h1: g.h1, answer: g.answer, need: g.need, loc: `guia-${g.slug}`, intro, extra })}
<section class="sec bone"><div class="wrap"><div class="prose">${sections}</div>${table}</div></section>
<section class="sec"><div class="wrap" style="max-width:860px">${H('Preguntas frecuentes', 'Respuestas <em>rápidas</em>')}${faqBlock(g.faq)}
<h3 class="subhead" style="margin-top:44px"><span>Fuentes</span></h3><ul class="srcs">${g.sources.map((s) => `<li>${s}</li>`).join('')}</ul></div></section>
<section class="sec bone"><div class="wrap">${H('Sigue leyendo', 'Servicios y <em>herramientas</em> relacionados')}${relatedLinks(g.related)}</div></section>
${ctaBand({ title: '¿Lo vemos <em>en tu caso?</em>', need: g.need })}`;
  const ld = [orgLd(), breadcrumbLd(trail),
    { '@type': 'Article', headline: strip(g.h1), description: g.desc, author: { '@id': `${SITE.url}/#org` }, publisher: { '@id': `${SITE.url}/#org` }, datePublished: SITE.updated, dateModified: SITE.updated, mainEntityOfPage: `${SITE.url}${path}`, inLanguage: 'es-CL', image: `${SITE.url}/assets/og.jpg` },
    faqLd(g.faq)];
  return { path, html: pageShell({ title: g.title, desc: g.desc, path, lang: 'es-CL', ld, body, ogType: 'article' }) };
}

// ---------------------------------------------------------------- Herramienta
export function toolPage(t) {
  const path = `/herramientas/${t.slug}`;
  const trail = [['Inicio', '/'], ['Herramientas', '/#herramientas'], [t.name, path]];
  const intro = `Hola Strata Factory, usé la herramienta «${t.name}» y quiero conversar.`;
  const body = `${pageHero({ trail, h1: t.h1, answer: t.answer, need: t.need, loc: `tool-${t.slug}`, intro })}
<section class="sec dark2"><div class="wrap">${toolMarkup(t.kind)}</div></section>
<section class="sec bone"><div class="wrap">${H('Siguiente paso', 'Servicios <em>relacionados</em>')}${relatedLinks(t.related)}</div></section>
${ctaBand({ title: '¿Revisamos <em>tu resultado?</em>', need: t.need })}`;
  const ld = [orgLd(), breadcrumbLd(trail.map(([n, u]) => [n, u.replace('#herramientas', '')])),
    { '@type': 'WebApplication', name: t.name, url: `${SITE.url}${path}`, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'es-CL', isAccessibleForFree: true, description: t.desc, publisher: { '@id': `${SITE.url}/#org` } }];
  return { path, html: pageShell({ title: t.title, desc: t.desc, path, lang: 'es-CL', ld, body }) };
}

// ---------------------------------------------------------------- Legales y 404
export function privacyPage() {
  const path = '/privacidad';
  const trail = [['Inicio', '/'], ['Política de privacidad', path]];
  const p = (t, b) => `<h2>${t}</h2>${b}`;
  const body = `<section class="ph"><div class="wrap">${`<ol class="crumbs"><li><a href="/">Inicio</a></li><li><span>Política de privacidad</span></li></ol>`}<h1>Política de <em>privacidad</em></h1><p class="answer"><b>En corto</b>Explicamos qué datos recopilamos cuando nos contactas desde este sitio, para qué los usamos y cómo puedes pedirnos acceder a ellos, corregirlos o eliminarlos.</p><p class="upd">Última actualización: ${SITE.updatedHuman}</p></div></section>
<section class="sec bone"><div class="wrap"><div class="prose">
${p('Quién es responsable', `<p>Strata Factory, con base en Santiago, Chile. Puedes contactarnos en <a class="link" href="mailto:${SITE.email}">${SITE.email}</a>.</p>`)}
${p('Qué datos recopilamos', '<ul><li>Los que nos entregas en el formulario previo a WhatsApp: nombre, número de WhatsApp, correo (opcional), qué necesitas y, si usas una herramienta del sitio, el resultado que obtuviste.</li><li><b>Datos de origen de la visita:</b> página desde la que llegaste, sitio de referencia, país estimado y parámetros de campañas (UTM), para saber qué canal nos trajo tu consulta.</li><li><b>Datos de navegación agregados</b>, mediante Google Analytics, para medir visitas y uso del sitio.</li></ul>')}
${p('Para qué los usamos', '<p>Solo para responder tu solicitud, contactarte por WhatsApp o correo y, si decides trabajar con nosotros, gestionar esa relación comercial. No vendemos tus datos.</p>')}
${p('Con quién los compartimos', '<ul><li><b>Google:</b> almacenamiento de las solicitudes (Google Sheets y Apps Script) y analítica web (Google Analytics).</li><li><b>WhatsApp (Meta):</b> cuando continúas la conversación por ese canal, aplican también sus propias condiciones.</li><li><b>Vercel:</b> alojamiento del sitio.</li></ul><p>Estos servicios pueden procesar datos fuera de Chile.</p>')}
${p('Cuánto tiempo los conservamos', '<p>Solo el tiempo necesario para responder tu solicitud y gestionar una eventual relación comercial. Puedes pedir su eliminación en cualquier momento.</p>')}
${p('Tus derechos', `<p>Puedes pedirnos acceder a tus datos, rectificarlos, eliminarlos u oponerte a su uso, conforme a la normativa chilena de protección de datos personales. Escríbenos a <a class="link" href="mailto:${SITE.email}">${SITE.email}</a> indicando tu nombre y el número o correo que nos entregaste; respondemos por el mismo medio.</p>`)}
${p('Cookies y analítica', '<p>Google Analytics puede usar cookies para medir el uso del sitio de forma agregada. Puedes bloquearlas desde la configuración de tu navegador sin perder acceso al contenido.</p>')}
${p('Cambios en esta política', '<p>Si la modificamos, publicaremos la versión nueva en esta página con su fecha de actualización.</p>')}
</div></div></section>`;
  const ld = [orgLd(), breadcrumbLd(trail)];
  return { path, html: pageShell({ title: 'Política de privacidad | Strata Factory', desc: 'Qué datos recopila Strata Factory desde este sitio, para qué los usa y cómo ejercer tus derechos de acceso, rectificación, eliminación y oposición.', path, lang: 'es-CL', ld, body }) };
}

export function notFoundPage() {
  const body = `<section class="ph" style="min-height:70vh;display:grid;align-items:center"><div class="wrap"><h1>Esta página <em>no existe</em></h1><p class="answer"><b>Error 404</b>Puede que el enlace haya cambiado con el rediseño. Vuelve al inicio o cuéntanos qué buscabas.</p><div class="btn-row"><a class="btn btn-red" href="/">Ir al inicio</a>${cta('Escribir por WhatsApp', { loc: '404' })}</div></div></section>`;
  return { path: '/404', html: pageShell({ title: 'Página no encontrada | Strata Factory', desc: 'La página que buscas no existe.', path: '/404', lang: 'es-CL', ld: [orgLd()], body, noindex: true }) };
}
