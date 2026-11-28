// Plantilla común: <head>, cabecera, pie, formulario de contacto, barra móvil de WhatsApp y JSON-LD.
export const SITE = {
  url: 'https://www.stratafactory.cl',
  name: 'Strata Factory',
  wa: '56981749481',
  waPretty: '+56 9 8174 9481',
  email: 'contacto@stratafactory.cl',
  ga: 'G-578XBGRQKM',
  gsv: 'p4IOxsoqqkGWL_Yt-hknPLWVNMkaUzTZ7UmfvjZakB8',
  updated: '2026-11-28',
  countries: [
    ['Chile', 'CL'], ['México', 'MX'], ['Colombia', 'CO'], ['Perú', 'PE'],
    ['Ecuador', 'EC'], ['Costa Rica', 'CR'], ['Panamá', 'PA']
  ]
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const waHref = (text) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
export const abs = (p) => SITE.url + p;

export const WA_ICON = '<svg class="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

export const NAV = [
  ['Servicios', '/servicios'],
  ['Industrias', '/industrias'],
  ['Países', '/paises'],
  ['Financiamiento', '/financiamiento'],
  ['Herramientas', '/herramientas/calculadora-whatsapp-api']
];

// ---------- JSON-LD ----------
export function orgNode(full = false) {
  const base = {
    '@type': ['ProfessionalService', 'Organization'],
    '@id': abs('/#org'),
    name: SITE.name,
    alternateName: 'Strata Factory Ingeniería de IA Operativa',
    url: abs('/'),
    logo: abs('/assets/favicon.png'),
    image: abs('/assets/og.jpg'),
    email: SITE.email,
    telephone: '+' + SITE.wa
  };
  if (!full) return base;
  return {
    ...base,
    description: 'Firma de ingeniería de IA operativa constituida en Chile. Rescata pilotos de IA, conecta agentes a ERPs locales y facturación electrónica, implementa cumplimiento de leyes de datos y controla costos de IA y WhatsApp API para medianas empresas y pymes de Chile y Latinoamérica.',
    address: { '@type': 'PostalAddress', addressLocality: 'Santiago', addressRegion: 'Región Metropolitana', addressCountry: 'CL' },
    geo: { '@type': 'GeoCoordinates', latitude: -33.448889, longitude: -70.669265 },
    areaServed: SITE.countries.map(([n]) => ({ '@type': 'Country', name: n })),
    knowsAbout: [
      'Rescate de pilotos de IA', 'ROI de inteligencia artificial', 'Integración de IA con ERP (Defontana, Softland, Bsale, SAP Business One, Odoo, Siigo, Alegra, CONTPAQi)',
      'Model Context Protocol (MCP)', 'Facturación electrónica (SII, CFDI 4.0, DIAN, SUNAT, SRI)', 'Shadow AI y gobernanza de IA', 'Ley 21.719 de protección de datos personales de Chile',
      'AI FinOps', 'Costos de WhatsApp Business API', 'Agentes de IA en WhatsApp', 'Habilitación de equipos en IA'
    ],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+' + SITE.wa, email: SITE.email, availableLanguage: 'es', areaServed: SITE.countries.map(([, c]) => c) }
  };
}
export const crumbNode = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) }))
});
export const faqNode = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } }))
});

// ---------- Fragmentos ----------
export function faqHTML(faqs, open = false) {
  return faqs.map(([q, a], i) => `<details class="faq"${open && i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><div class="ans">${a}</div></details>`).join('\n');
}

export function crumbsHTML(items, dark = false) {
  if (!items || items.length < 2) return '';
  return `<nav aria-label="Ruta" class="text-sm ${dark ? 'text-slate-300' : 'text-slate2'} mb-5"><ol class="flex flex-wrap gap-x-2 gap-y-1">${items.map(([n, p], i) =>
    i < items.length - 1 ? `<li><a class="underline underline-offset-2 ${dark ? 'hover:text-white' : 'hover:text-brand'}" href="${p}">${esc(n)}</a><span aria-hidden="true" class="ml-2">/</span></li>` : `<li aria-current="page">${esc(n)}</li>`).join('')}</ol></nav>`;
}

// Enlace que abre el miniform (y sin JS es un enlace normal a WhatsApp)
export function ctaWA(label, { need = '', intro = 'Hola Strata Factory, quiero cotizar.', loc = '', cls = 'btn-wa' } = {}) {
  return `<a href="${waHref(intro)}" data-open-form data-need="${need}" data-track="form_open" data-loc="${loc}" class="${cls}" rel="noopener">${WA_ICON}<span>${esc(label)}</span></a>`;
}

function header() {
  const links = NAV.map(([n, p]) => `<a href="${p}" class="hover:text-brand py-2">${n}</a>`).join('');
  const mlinks = [['Servicios', '/servicios'], ['Productos', '/productos'], ['Industrias', '/industrias'], ['Países', '/paises'], ['Financiamiento', '/financiamiento'], ['Calculadora WhatsApp API', '/herramientas/calculadora-whatsapp-api'], ['Test: ¿por qué falló tu piloto?', '/herramientas/test-piloto-ia'], ['Guías', '/guias/ley-datos-personales-ia-chile']]
    .map(([n, p]) => `<a href="${p}" class="block py-3.5 border-b border-slate-200 text-base font-semibold">${n}</a>`).join('');
  return `<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:p-3 focus:rounded">Saltar al contenido</a>
<header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
  <div class="wrap h-16 md:h-[72px] flex items-center justify-between gap-4">
    <a href="/" class="flex items-center min-h-[44px]" aria-label="Strata Factory, inicio"><img src="/assets/logo.webp" width="410" height="112" alt="Strata Factory" class="h-10 md:h-12 w-auto" fetchpriority="high"></a>
    <nav class="hidden lg:flex items-center gap-7 text-sm font-semibold" aria-label="Principal">${links}</nav>
    <div class="flex items-center gap-2">
      <a href="${waHref('Hola Strata Factory, quiero cotizar.')}" data-open-form data-track="form_open" data-loc="nav" class="hidden sm:inline-flex btn-red !min-h-[44px] !px-4 text-sm" rel="noopener">Cotizar</a>
      <button id="menuBtn" type="button" class="lg:hidden w-11 h-11 flex items-center justify-center" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobileMenu">
        <svg id="iconOpen" class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <svg id="iconClose" class="w-7 h-7 hidden" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
  </div>
  <div id="mobileMenu" class="hidden lg:hidden border-t border-slate-200 bg-white max-h-[calc(100dvh-4rem)] overflow-y-auto"><div class="wrap pb-4">${mlinks}</div></div>
</header>`;
}

export function contactSection(need = '', intro = 'Hola Strata Factory, quiero cotizar.') {
  return `<section id="contacto" class="bg-ink text-white sec" aria-labelledby="contacto-h">
  <div class="wrap grid md:grid-cols-2 gap-10 md:gap-14 items-start">
    <div>
      <h2 id="contacto-h" class="h-lg">Cuéntanos tu caso y abrimos el chat con tu solicitud lista</h2>
      <p class="lead mt-4 text-slate-200">Conversación inicial de 15 minutos, sin costo. Si hay encaje, te proponemos un diagnóstico con precio y plazo cerrados por escrito.</p>
      <ul class="mt-6 space-y-2 text-slate-200">
        <li>Respondemos por WhatsApp y correo, en horario hábil de Chile.</li>
        <li>Sin letra chica: alcance, plazo y precio antes de construir.</li>
        <li>Tu información se usa solo para responder tu solicitud (<a href="/privacidad" class="underline">privacidad</a>).</li>
      </ul>
      <p class="mt-6 text-slate-300 text-sm">¿Prefieres escribir directo? <a data-direct class="underline font-semibold text-white" href="https://wa.me/${SITE.wa}">${SITE.waPretty}</a> · <a class="underline font-semibold text-white" href="mailto:${SITE.email}">${SITE.email}</a></p>
    </div>
    <div class="bg-white text-ink rounded-2xl p-5 md:p-7 shadow-2xl">
      <div data-inline-form data-need="${need}" data-intro="${esc(intro)}" data-loc="contacto"></div>
      <noscript><a data-direct class="btn-wa w-full" href="https://wa.me/${SITE.wa}">${WA_ICON}<span>Escribir por WhatsApp</span></a></noscript>
    </div>
  </div>
</section>`;
}

function footer() {
  const col = (t, items) => `<div><p class="font-display font-bold text-white mb-3">${t}</p><ul class="space-y-1">${items.map(([n, p]) => `<li><a class="inline-block py-1.5 hover:text-white hover:underline" href="${p}">${n}</a></li>`).join('')}</ul></div>`;
  return `<footer class="bg-[#0a1330] text-slate-300 pt-12 pb-32 md:pb-12 text-sm">
  <div class="wrap grid sm:grid-cols-2 lg:grid-cols-4 gap-9">
    <div><img src="/assets/logo.webp" width="410" height="112" alt="Strata Factory" class="h-10 w-auto brightness-0 invert" loading="lazy">
      <p class="mt-4 max-w-xs">Ingeniería de IA operativa para medianas empresas y pymes de Chile y Latinoamérica. Santiago, Chile.</p>
      <p class="mt-3"><a class="hover:text-white underline" href="mailto:${SITE.email}">${SITE.email}</a><br><a data-direct class="hover:text-white underline" href="https://wa.me/${SITE.wa}">${SITE.waPretty}</a></p></div>
    ${col('Servicios', [['Diagnóstico de ROI', '/servicios/diagnostico-roi-ia'], ['Rescate de pilotos', '/servicios/rescate-pilotos-ia'], ['IA conectada a tu ERP', '/servicios/integracion-erp-mcp'], ['Cumplimiento y Shadow AI', '/servicios/cumplimiento-ia-shadow-ai'], ['FinOps WhatsApp API', '/servicios/finops-whatsapp-api'], ['Operación administrada', '/servicios/operacion-ia-administrada'], ['Capacitación de equipos', '/servicios/capacitacion-ia-equipos'], ['Productos', '/productos']])}
    ${col('Recursos', [['Precios', '/servicios#precios'], ['Industrias', '/industrias'], ['Países', '/paises'], ['Financiamiento', '/financiamiento'], ['Ley de datos e IA en Chile', '/guias/ley-datos-personales-ia-chile'], ['Costos WhatsApp API 2026', '/guias/whatsapp-api-costos-2026'], ['Calculadora WhatsApp API', '/herramientas/calculadora-whatsapp-api'], ['Calculadora costo manual', '/herramientas/calculadora-costo-manual'], ['Test: ¿por qué falló tu piloto?', '/herramientas/test-piloto-ia']])}
    ${col('Casos', [['Postventa inmobiliaria', '/casos/inmobiliaria'], ['E-commerce y retail', '/casos/ecommerce'], ['Salud, estética y servicios', '/casos/salud'], ['Política de privacidad', '/privacidad']])}
  </div>
  <div class="wrap mt-10 pt-6 border-t border-white/10 text-slate-400">© 2026 Strata Factory · Santiago, Chile · Atendemos Chile, México, Colombia, Perú, Ecuador, Costa Rica y Panamá, de forma remota.</div>
</footer>
<div id="stickyBar" class="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur px-3 pt-2.5 shadow-[0_-6px_20px_rgba(15,27,61,0.18)] transition-transform duration-200" style="padding-bottom:max(0.65rem,env(safe-area-inset-bottom))">
  <a href="${waHref('Hola Strata Factory, quiero cotizar.')}" data-open-form data-track="form_open" data-loc="sticky" class="btn-wa w-full !min-h-[54px] text-[1.05rem]" rel="noopener">${WA_ICON}<span>Cotizar por WhatsApp</span></a>
</div>
<a href="${waHref('Hola Strata Factory, quiero cotizar.')}" data-open-form data-track="form_open" data-loc="flotante" class="hidden md:inline-flex fixed bottom-6 right-6 z-40 btn-wa shadow-xl rounded-full !px-5" rel="noopener" id="floatWA">${WA_ICON}<span>Contactar</span></a>`;
}

export function page(o) {
  const url = abs(o.path);
  const og = o.og || abs('/assets/og.jpg');
  const graph = [orgNode(o.path === '/'), ...(o.jsonld || [])];
  if (o.crumbs) graph.push(crumbNode(o.crumbs));
  if (o.path === '/') graph.push({ '@type': 'WebSite', '@id': abs('/#site'), url: abs('/'), name: SITE.name, inLanguage: 'es-CL', publisher: { '@id': abs('/#org') } });
  return `<!DOCTYPE html>
<html lang="es-CL" class="scroll-smooth">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<meta name="author" content="Strata Factory">
<meta name="robots" content="${o.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
<meta name="theme-color" content="#0F1B3D">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es-CL" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/favicon.png">
<meta name="google-site-verification" content="${SITE.gsv}">
<meta name="geo.region" content="CL-RM"><meta name="geo.placename" content="Santiago"><meta name="geo.position" content="-33.448889;-70.669265">
<meta property="og:type" content="${o.type === 'article' ? 'article' : 'website'}">
<meta property="og:site_name" content="Strata Factory">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="es_CL">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.description)}">
<meta name="twitter:image" content="${og}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
<link rel="preload" href="/assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css">
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.ga}');</script>
</head>
<body class="bg-white text-ink antialiased pb-24 md:pb-0 selection:bg-brand selection:text-white">
${header()}
<main id="main">
${o.body}
${o.noContact ? '' : contactSection(o.need || '', o.intro || 'Hola Strata Factory, quiero cotizar.')}
</main>
${footer()}
<script src="/assets/app.js" defer></script>
</body>
</html>
`;
}
