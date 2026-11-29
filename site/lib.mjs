import { SITE, NEED_CHIPS, SERVICES, SECTOR_PAGES, COUNTRY_PAGES } from './content.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const strip = (s) => String(s).replace(/<[^>]+>/g, '');
export const waLink = (text) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
export const DEFAULT_INTRO = 'Hola Strata Factory, quiero cotizar la automatización de un proceso en mi empresa.';

const ICONS = {
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2C14.3 8.4 13.3 8 12 8c-1.7 0-2.8.8-2.8 2s1 1.7 2.8 2 2.8.8 2.8 2-1.1 2-2.8 2c-1.3 0-2.4-.4-2.9-1.2M12 6.5V8m0 8v1.5"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9zM3 7.5 12 12l9-4.5M12 12v9"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.1L3.5 17.4a1.6 1.6 0 0 0 2.3 2.3l5.8-5.8a4 4 0 0 0 5.1-5.2l-2.4 2.4-2-.5-.5-2z"/>',
  doc: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 14l2 2 3.5-4"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v4"/>',
  rescue: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  home: '<path d="M3 11 12 3l9 8M5 9.5V21h14V9.5M10 21v-6h4v6"/>',
  store: '<path d="M4 9 5.5 4h13L20 9M4 9v11h16V9M4 9c0 1.7 1.3 3 2.7 3S9.3 10.7 9.3 9c0 1.7 1.3 3 2.7 3s2.7-1.3 2.7-3c0 1.7 1.3 3 2.7 3S20 10.7 20 9"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.4 4.4 0 0 1 12 7.3 4.4 4.4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  truck: '<path d="M2 6h11v11H2zM13 10h4l3 3v4h-7"/><circle cx="6.5" cy="18" r="2"/><circle cx="16.5" cy="18" r="2"/>',
  bank: '<path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m7.5 12.5 3 3 6-6.5"/>',
  tick: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 12h8"/>',
  building: '<path d="M3 21h18M5 21V8l7-4 7 4v13M9 12h2M13 12h2M9 16h2M13 16h2"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.5 3.2-5.5 6.5-5.5s5.9 2 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17.5 14.2c2.3.3 3.7 2 4 4.8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};
export function icon(name, extra = '') {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICONS[name] || ICONS.bolt}</svg>`;
}
export const WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

// Botón que abre el formulario (y sin JS sigue siendo un enlace a WhatsApp)
export function cta(label, { need = '', loc = 'cta', intro = DEFAULT_INTRO, cls = 'btn btn-wa', ctx = '', id = '' } = {}) {
  return `<a ${id ? `id="${id}" ` : ''}href="${waLink(intro)}" class="${cls}" data-open-form data-need="${esc(need)}" data-loc="${esc(loc)}" data-intro="${esc(intro)}" data-ctx="${esc(ctx)}" data-track="cta_click" rel="noopener">${WA_SVG}<span>${label}</span></a>`;
}
export const svc = (slug) => SERVICES.find((x) => x.slug === slug);

// ------------------------------------------------------------------ Mini interfaces (ilustraciones de producto)
export function mini(kind) {
  const T = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const M = {
    chat: `<div class="ui chat"><div class="b in">Hola, necesito 20 cajas del SKU 4410 para mañana</div><div class="b out">¡Listo! Hay stock ${T} Pedido #4821 confirmado, despacho mañana 10:00</div><div class="sys">${T} Ingresado en tu ERP</div></div>`,
    cobranza: `<div class="ui rows"><div class="rh">Cobranza de hoy</div><div class="r"><span>Factura 1032</span><i class="pill g">Pagada</i></div><div class="r"><span>Factura 1045</span><i class="pill a">Recordatorio enviado</i></div><div class="r"><span>Factura 1051</span><i class="pill rd">Vence hoy</i></div><div class="sys">${T} Conciliada con tu banco</div></div>`,
    stock: `<div class="ui stock"><div class="rh">Stock único · SKU 4410</div><div class="sb"><span>Shopify</span><i style="--w:72%"></i><b>34</b></div><div class="sb"><span>MercadoLibre</span><i style="--w:72%"></i><b>34</b></div><div class="sb"><span>Tienda</span><i style="--w:72%"></i><b>34</b></div><div class="sys a">Reponer en 3 días</div></div>`,
    ticket: `<div class="ui flow"><div class="st on">${T}<b>Foto recibida</b><small>Cliente · WhatsApp</small></div><div class="st on">${T}<b>Asignado</b><small>Plazo: 48 h</small></div><div class="st on">${T}<b>Acta firmada</b><small>Registro auditable</small></div></div>`,
    doc: `<div class="ui docx"><div class="pdf"><i></i><i></i><i style="width:60%"></i><i></i><i style="width:75%"></i><span>factura.pdf</span></div><div class="arrow">${icon('arrow')}</div><div class="fields"><div><small>Proveedor</small><b>Validado</b></div><div><small>Monto</small><b>Coincide con OC</b></div><div><small>Estado</small><b class="g">En tu ERP</b></div></div></div>`,
    erp: `<div class="ui nodes"><div class="nd">${icon('chat')}<small>WhatsApp</small></div><div class="ln"></div><div class="nd hot">${icon('bolt')}<small>Strata</small></div><div class="ln"></div><div class="nd">${icon('building')}<small>Tu ERP</small></div></div>`,
    rescue: `<div class="ui rows"><div class="rh">Pruebas con casos reales</div><div class="r"><span>Pregunta de precio</span><i class="pill g">OK</i></div><div class="r"><span>Pedido con descuento</span><i class="pill g">OK</i></div><div class="r"><span>Reclamo de despacho</span><i class="pill a">A una persona</i></div></div>`,
    costos: `<div class="ui cmp2"><div class="rh">Mensajes facturables al mes</div><div class="cr"><span>Antes</span><i style="--w:100%" class="x"></i><b>22.000</b></div><div class="cr"><span>Con Strata</span><i style="--w:39%" class="y"></i><b>8.500</b></div><div class="sys">${T} −61% con el mismo resultado</div></div>`,
    shield: `<div class="ui rows"><div class="rh">Antes de enviar a la IA</div><div class="r"><span>RUT 12.345.678-9</span><i class="pill g">Protegido</i></div><div class="r"><span>Tarjeta ••••</span><i class="pill g">Protegida</i></div><div class="sys">${T} Uso registrado y auditable</div></div>`,
  };
  return M[kind] || '';
}

// ------------------------------------------------------------------ JSON-LD
const ORG_ID = `${SITE.url}/#org`;
export function orgLd() {
  return {
    '@type': ['ProfessionalService', 'Organization'], '@id': ORG_ID, name: SITE.name, alternateName: 'Strata Factory Automatización con IA', url: `${SITE.url}/`,
    logo: `${SITE.url}/assets/logo.webp`, image: `${SITE.url}/assets/og.jpg`,
    description: 'Firma chilena de automatización con IA para empresas medianas y PyMEs de Latinoamérica: agentes de WhatsApp, cobranza y conciliación, inventario y compras, postventa y lectura de documentos, conectados a tu ERP.',
    email: SITE.email, telephone: '+56981749481', slogan: 'Menos trabajo manual. Más margen.',
    address: { '@type': 'PostalAddress', addressLocality: 'Santiago', addressRegion: 'Región Metropolitana', addressCountry: 'CL' },
    geo: { '@type': 'GeoCoordinates', latitude: -33.448889, longitude: -70.669265 },
    areaServed: ['Chile', 'Perú', 'Colombia', 'México', 'Ecuador', 'Costa Rica', 'Panamá'].map((n) => ({ '@type': 'Country', name: n })),
    knowsAbout: ['Automatización de procesos con IA', 'Agentes de IA en WhatsApp', 'Conciliación bancaria automática', 'Integración de ERP con IA', 'Automatización de cobranza', 'Inventario multicanal', 'Lectura automática de documentos', 'Postventa automatizada', 'Costo de WhatsApp Business API'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+56981749481', email: SITE.email, availableLanguage: 'es', areaServed: ['CL', 'PE', 'CO', 'MX', 'EC', 'CR', 'PA'] },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Servicios de automatización con IA', itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.url}/servicios/${s.slug}`, description: s.card } })) },
  };
}
export const breadcrumbLd = (trail) => ({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${url}` })) });
export const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });

// ------------------------------------------------------------------ Layout
const NAV = [['Servicios', '#servicios'], ['Resultados', '#resultados'], ['Calculadora', '#calculadora'], ['Cómo trabajamos', '#metodo'], ['Rubros', '#rubros'], ['FAQ', '#faq']];

export function head({ title, desc, path, lang = 'es-CL', ld = [], ogType = 'website', noindex = false }) {
  const url = `${SITE.url}${path}`;
  const graph = JSON.stringify({ '@context': 'https://schema.org', '@graph': ld });
  return `<!DOCTYPE html>
<html lang="${lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'}">
<meta name="theme-color" content="#0A1030">
<meta name="author" content="Strata Factory">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="${lang}" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/favicon.png">
<meta name="google-site-verification" content="${SITE.gsv}">
<meta name="geo.region" content="CL-RM"><meta name="geo.placename" content="Santiago"><meta name="geo.position" content="-33.448889;-70.669265">
<meta property="og:type" content="${ogType}"><meta property="og:site_name" content="Strata Factory"><meta property="og:locale" content="es_CL">
<meta property="og:url" content="${url}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE.url}/assets/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE.url}/assets/og.jpg">
<link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css?v=${SITE.updated}">
<script>document.documentElement.className='js'</script>
<script type="application/ld+json">${graph}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.ga}');</script>
</head>`;
}

export function header(home = false) {
  const p = home ? '' : '/';
  const links = NAV.map(([t, h]) => `<a href="${p}${h}">${t}</a>`).join('');
  const menu = NAV.map(([t, h]) => `<a class="m" href="${p}${h}" data-close-menu>${t}${icon('arrow', 'width="22" height="22"')}</a>`).join('');
  return `<a class="skip" href="#main">Saltar al contenido</a>
<header class="hdr"><div class="wrap">
<a class="logo" href="/" aria-label="Strata Factory, inicio"><img src="/assets/logo.webp" width="132" height="36" alt="Strata Factory"></a>
<nav class="nav" aria-label="Principal">${links}</nav>
${cta('Cotizar', { loc: 'header', cls: 'btn btn-wa hdr-cta' })}
<button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><i></i></button>
</div></header>
<div class="menu" id="menu"><nav aria-label="Menú móvil">${menu}</nav>${cta('Cotizar por WhatsApp', { loc: 'menu', cls: 'btn btn-wa btn-block' })}</div>`;
}

export function footer() {
  const li = (arr) => arr.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('');
  return `<footer class="ftr"><div class="wrap">
<div><a href="/" aria-label="Strata Factory"><img src="/assets/logo.webp" width="132" height="36" alt="Strata Factory"></a>
<p style="margin-top:18px;max-width:34ch;font-size:.92rem">Automatización con IA para empresas medianas y PyMEs de Chile y Latinoamérica. Menos trabajo manual, más margen.</p>
<p style="margin-top:16px;font-size:.9rem"><a href="${waLink(DEFAULT_INTRO)}" data-open-form data-loc="footer" style="color:#fff;font-weight:700">${SITE.waHuman}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a><br>Santiago, Chile</p></div>
<div class="cols">
<div><h4>Servicios</h4><ul>${li(SERVICES.map((s) => [s.name, `/servicios/${s.slug}`]))}</ul></div>
<div><h4>Rubros</h4><ul>${li(SECTOR_PAGES.map((s) => [s.name, `/casos/${s.slug}`]))}</ul></div>
<div><h4>Países</h4><ul>${li(Object.entries(COUNTRY_PAGES).map(([k, c]) => [`Automatización en ${c.name}`, `/${k}`]))}<li><a href="/privacidad">Privacidad</a></li><li><a href="/llms.txt">llms.txt</a></li></ul></div>
</div>
<p class="copy">© 2026 Strata Factory · Santiago, Chile. Las cifras de referencia citan su fuente; los resultados de cada empresa se miden contra su propia línea base.</p>
</div></footer>`;
}

export function sticky() {
  return `<div class="sticky" id="sticky">${cta('Cotizar por WhatsApp', { loc: 'sticky', cls: 'btn btn-wa' })}</div>
<a class="fab" id="fab" href="${waLink(DEFAULT_INTRO)}" data-open-form data-loc="fab" data-track="cta_click">${WA_SVG}<span>Cotiza por WhatsApp</span></a>`;
}

export function leadForm({ inline = false, id = 'lf' } = {}) {
  const chips = NEED_CHIPS.map(([k, l]) => `<button type="button" class="cp" data-need-chip="${k}" aria-pressed="false">${l}</button>`).join('');
  return `<form data-lead id="${id}" novalidate class="${inline ? '' : 'steps2'}" ${inline ? '' : 'data-s="1"'}>
<div class="s1"><div class="fld"><span class="lb">¿Qué quieres automatizar?</span><div class="chips" role="group" aria-label="Qué quieres automatizar">${chips}</div></div></div>
<div class="s2">
<div class="fld"><label for="${id}-n">Nombre</label><input class="in-t" id="${id}-n" name="nombre" type="text" required minlength="2" autocomplete="name" placeholder="Tu nombre"></div>
<div class="fld"><label for="${id}-w">WhatsApp</label><input class="in-t" id="${id}-w" name="whatsapp" type="tel" required inputmode="tel" autocomplete="tel" maxlength="25" placeholder="+56 9 1234 5678"></div>
<div class="fld"><label for="${id}-e">Correo <span style="font-weight:500;color:var(--mute-ink)">(opcional)</span></label><input class="in-t" id="${id}-e" name="email" type="email" inputmode="email" autocomplete="email" placeholder="nombre@empresa.com"></div>
<input class="hp" type="text" name="empresa_web" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="consent"><input type="checkbox" name="consent" required><span>Acepto que Strata Factory use mis datos solo para responder esta solicitud. <a href="/privacidad" target="_blank" rel="noopener">Política de privacidad</a></span></label>
<p class="err" role="alert"></p>
<button type="submit" class="btn btn-wa btn-block">${WA_SVG}<span>Cotizar por WhatsApp</span></button>
</div></form>`;
}

export function sheet() {
  return `<dialog class="sheet" id="leadDialog" aria-labelledby="leadTitle"><div class="sheet-in">
<div class="grab" aria-hidden="true"></div><button class="x" type="button" data-close aria-label="Cerrar">&times;</button>
<div id="leadWrap"><h2 id="leadTitle">Cotiza tu proyecto</h2><p class="sub" id="leadSub">Dos toques y abrimos WhatsApp con tu solicitud lista. Respondemos con una propuesta de alcance, plazo y valor cerrados.</p><div style="margin-top:14px">${leadForm({ id: 'lfd' })}</div></div>
<div class="done" id="leadDone" role="status"><div class="ok">${icon('check')}</div><h2 id="leadDoneT">¡Listo!</h2><p class="sub">Abrimos WhatsApp con tu solicitud. Si no se abrió, toca el botón.</p>
<a id="leadDoneWa" class="btn btn-wa btn-block" href="#" target="_blank" rel="noopener">${WA_SVG}<span>Abrir WhatsApp</span></a><button type="button" class="btn btn-line btn-block" data-close>Cerrar</button></div>
</div></dialog>`;
}

export function pageShell({ title, desc, path, lang, ld, body, rubro = 'otro', ogType, noindex, home = false }) {
  return `${head({ title, desc, path, lang, ld, ogType, noindex })}
<body data-rubro="${rubro}" data-path="${path}">
${header(home)}
<main id="main">${body}</main>
${footer()}
${sticky()}
${sheet()}
<script src="/assets/app.js?v=${SITE.updated}" defer></script>
</body></html>`;
}

export const crumbs = (trail) => `<ol class="crumbs" aria-label="Migas de pan">${trail.map(([n, u], i) => `<li>${i < trail.length - 1 ? `<a href="${u}">${n}</a>` : `<span aria-current="page">${n}</span>`}</li>`).join('')}</ol>`;
export const faqBlock = (faq) => `<div class="faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><div class="a">${a}</div></details>`).join('')}</div>`;

export function relatedLinks(slugs) {
  const items = slugs.map((s) => svc(s)).filter(Boolean).map((sv) => [sv.name, `/servicios/${sv.slug}`]);
  return `<div class="related">${items.map(([n, u]) => `<a href="${u}"><span>${n}</span>${icon('arrow')}</a>`).join('')}</div>`;
}

export function resultCards(results, dark = false) {
  return `<div class="res-grid ${dark ? 'dk' : ''}">${results.map(([n, t, s], i) => `<div class="rc rv" style="--d:${i * 0.07}s"><div class="n">${n}</div><p>${t}</p><div class="s">${s}</div></div>`).join('')}</div>`;
}

export function ctaBand({ title, need = '' }) {
  return `<section class="cta" id="contacto" data-need="${need}"><div class="wrap"><div><h2>${title}</h2><p class="lead" style="color:var(--mute);margin-top:18px;max-width:46ch">Conversación inicial de 15 minutos, sin costo. Te respondemos con una propuesta de alcance, plazo y valor cerrados.</p>
<ul class="bul"><li>${icon('tick')}Sin compromiso</li><li>${icon('tick')}Conectado a tu ERP actual</li><li>${icon('tick')}Resultados medidos contra tu línea base</li></ul></div>
<div class="formcard rv"><h3>Cotiza tu proyecto en 20 segundos</h3>${leadForm({ inline: true, id: 'lfc' })}</div></div></section>`;
}
