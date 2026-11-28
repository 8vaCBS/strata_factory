// Genera todo el sitio estático (HTML, sitemap, robots, llms.txt) desde los contenidos en scripts/content.
// Uso:  npm run build   (genera HTML y compila el CSS)
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, abs } from './lib/layout.mjs';
import { SERVICES, PRODUCTS } from './content/services.mjs';
import { INDUSTRIES, COUNTRIES, FUNDING, HOME_FAQS } from './content/data.mjs';
import { home } from './pages/home.mjs';
import { servicePages, serviciosIndex, productos, industrias, paises, financiamiento } from './pages/hub.mjs';
import { guiaLey, guiaWA } from './pages/guides.mjs';
import { toolPages, casePages, privacidad, notFound } from './pages/misc.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pages = [home(), serviciosIndex(), ...servicePages(), productos(), industrias(), paises(), financiamiento(), guiaLey(), guiaWA(), ...toolPages(), ...casePages(), privacidad(), notFound()];

// Etiquetas de columna en cada celda, para que las tablas se lean como fichas en móvil
function labelCells(html) {
  return html.replace(/<table[\s\S]*?<\/table>/g, (tbl) => {
    const heads = [...tbl.matchAll(/<th scope="col">([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/"/g, '&quot;'));
    return tbl.replace(/<tr>([\s\S]*?)<\/tr>/g, (row, inner) => {
      if (!inner.includes('<td')) return row;
      let i = -1;
      return '<tr>' + inner.replace(/<(th scope="row"|td)([^>]*)>/g, (m, tag, rest) => { i++; return tag === 'td' && heads[i] ? `<td data-label="${heads[i]}"${rest}>` : m; }) + '</tr>';
    });
  });
}
for (const p of pages) p.html = labelCells(p.html);

for (const p of pages) {
  const f = resolve(root, p.file);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, p.html);
}

// ---- sitemap ----
const urlOf = (file) => file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, '');
const prio = (u) => (u === '/' ? '1.0' : u === '/servicios' ? '0.9' : u.startsWith('/servicios/') || u.startsWith('/guias/') ? '0.8' : u === '/privacidad' ? '0.3' : '0.7');
const sm = pages.filter((p) => p.file !== '404.html').map((p) => { const u = urlOf(p.file); return `  <url><loc>${abs(u)}</loc><lastmod>${SITE.updated}</lastmod><priority>${prio(u)}</priority></url>`; }).join('\n');
writeFileSync(resolve(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);

// ---- robots: crawlers de IA generativa permitidos explícitamente ----
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'Googlebot'];
writeFileSync(resolve(root, 'robots.txt'), `User-agent: *\nAllow: /\n\n# Crawlers de IA generativa y buscadores: permitidos explícitamente\n${bots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n')}\n\nSitemap: ${abs('/sitemap.xml')}\n`);

// ---- llms.txt (resumen) y llms-full.txt (contenido completo) ----
const link = (n, p, d) => `- [${n}](${abs(p)}): ${d}`;
const llms = `# Strata Factory

> Firma de ingeniería de IA operativa constituida en Chile (Santiago). Mide el retorno real de la IA, rescata pilotos que no llegaron a producción, conecta agentes a ERPs locales y facturación electrónica sin migrar software, y controla el cumplimiento de leyes de datos y los costos de IA y de WhatsApp Business API. Atiende de forma remota a medianas empresas y pymes de Chile, México, Colombia, Perú, Ecuador, Costa Rica y Panamá. Precio y plazo cerrados por escrito.

## Servicios
${SERVICES.map((s) => link(s.name, `/servicios/${s.slug}`, `${s.short} ${s.precio.clp}. Plazo: ${s.plazo}.`)).join('\n')}
${link('Productos (Micro-SaaS)', '/productos', 'Strata Postventa, Strata Concilia DTE y Strata WA-FinOps Proxy. Beta asistida en 2027.')}
${link('Precios de referencia', '/servicios#precios', 'Tabla de precios en CLP + IVA y USD.')}

## Guías y herramientas
${link('La Ley 21.719 y tu IA', '/guias/ley-datos-personales-ia-chile', 'Vigencia desde el 15 de octubre de 2027, cronología del aplazamiento y controles técnicos.')}
${link('Costos de WhatsApp Business API 2026', '/guias/whatsapp-api-costos-2026', 'Cobro por mensaje de servicio desde el 1 de octubre de 2026, tarifas por país y palancas de ahorro.')}
${link('Calculadora de WhatsApp API', '/herramientas/calculadora-whatsapp-api', 'Estima el costo anual por país y el ahorro al consolidar mensajes.')}
${link('Calculadora de tareas manuales', '/herramientas/calculadora-costo-manual', 'Costo mensual de una tarea manual repetitiva.')}
${link('Test: ¿por qué falló tu piloto de IA?', '/herramientas/test-piloto-ia', 'Recomienda el mejor primer paso.')}

## Industrias, países y financiamiento
${link('Industrias', '/industrias', INDUSTRIES.map((i) => i.name).join('; '))}
${link('Países', '/paises', COUNTRIES.map((c) => c.name).join(', '))}
${link('Financiamiento', '/financiamiento', 'CORFO PATI, franquicia SENCE, ProInnóvate, Fábricas de Productividad, PROCOMER y ANDE.')}

## Casos
${link('Postventa inmobiliaria', '/casos/inmobiliaria', 'Observaciones por WhatsApp, contratistas con plazo y acta digital.')}
${link('E-commerce y retail', '/casos/ecommerce', 'Inventario sincronizado y agente de despacho.')}
${link('Salud, estética y servicios', '/casos/salud', 'Agenda con IA y liquidación automática de honorarios.')}

## Texto completo
- [llms-full.txt](${abs('/llms-full.txt')}): contenido completo de servicios, precios, preguntas frecuentes, países y financiamiento.

## Contacto
- Email: ${SITE.email}
- WhatsApp: ${SITE.waPretty}
- Santiago, Chile
`;
writeFileSync(resolve(root, 'llms.txt'), llms);

const strip = (h) => h.replace(/<a [^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g, (_, h2, t) => `${t} (${h2.startsWith('http') ? h2 : abs(h2)})`).replace(/<[^>]+>/g, '');
const full = `# Strata Factory: contenido completo (actualizado ${SITE.updated})

Strata Factory es una firma de ingeniería de IA operativa constituida en Chile, con base en Santiago. Atiende de forma remota a medianas empresas y pymes de Chile, México, Colombia, Perú, Ecuador, Costa Rica y Panamá. Contacto: ${SITE.email}, WhatsApp ${SITE.waPretty}.

## Servicios y precios (referencia, CLP + IVA / USD)
${SERVICES.map((s) => `### ${s.name}\nURL: ${abs('/servicios/' + s.slug)}\n${strip(s.answer)}\nPlazo: ${s.plazo}. Precio en Chile: ${s.precio.clp}. Referencia LATAM: ${s.precio.usd}. ${s.precio.note}\nCómo se mide: ${s.measure}\nEntregables:\n${s.deliver.map((d) => '- ' + d).join('\n')}`).join('\n\n')}

## Productos (Micro-SaaS, beta asistida en 2027)
Cobro por empresa, usuarios ilimitados: puesta en marcha de $450.000 (USD 500) más $190.000 a $450.000 al mes (USD 199 a 499), más IVA.
${PRODUCTS.map((p) => `- ${p.name} (${p.for}): ${p.what}`).join('\n')}

## Industrias
${INDUSTRIES.map((i) => `### ${i.name}\nProblema: ${i.pain}\nSolución: ${i.solution}`).join('\n\n')}

## Países
${COUNTRIES.map((c) => `### ${c.name}\nNorma: ${c.rule}\nERP y facturación: ${c.erp}\nPor dónde empezamos: ${c.wedge}\nTarifa de Meta, mensaje de servicio: ${c.wa}`).join('\n\n')}

## Financiamiento (referencia a noviembre de 2026; confirmar bases vigentes)
${FUNDING.map(([p, i, c, u]) => `- ${p}, ${i}: ${c} ${u}`).join('\n')}

## Preguntas frecuentes
${HOME_FAQS.map(([q, a]) => `### ${q}\n${strip(a)}`).join('\n\n')}
`;
writeFileSync(resolve(root, 'llms-full.txt'), full);

console.log(`OK: ${pages.length} páginas + sitemap + robots + llms`);
