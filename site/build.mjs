// Generador estático de stratafactory.cl · uso: node site/build.mjs  → escribe en /public
import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SERVICES, SECTOR_PAGES, COUNTRY_PAGES, FAQ_HOME } from './content.mjs';
import { strip } from './lib.mjs';
import { homePage } from './home.mjs';
import { servicePage, sectorPage, countryPage, privacyPage, notFoundPage } from './pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public');
const st = join(root, 'site', 'static');

if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(out, { recursive: true });

mkdirSync(join(out, 'assets'), { recursive: true });
cpSync(join(st, 'fonts'), join(out, 'fonts'), { recursive: true });
cpSync(join(st, 'styles.css'), join(out, 'assets', 'styles.css'));
for (const f of readdirSync(join(st, 'assets'))) cpSync(join(st, 'assets', f), join(out, 'assets', f));
writeFileSync(join(out, 'assets', 'app.js'), readFileSync(join(st, 'app.js'), 'utf8').replace('__WA__', SITE.wa).replace('__ENDPOINT__', SITE.endpoint));

const pages = [{ path: '/', html: homePage(), pri: '1.0' }];
SERVICES.forEach((s) => pages.push({ ...servicePage(s), pri: '0.9' }));
SECTOR_PAGES.forEach((s) => pages.push({ ...sectorPage(s), pri: '0.8' }));
Object.keys(COUNTRY_PAGES).forEach((k) => pages.push({ ...countryPage(k), pri: '0.8' }));
pages.push({ ...privacyPage(), pri: '0.3' });

for (const p of pages) {
  const file = p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`;
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), p.html);
}
writeFileSync(join(out, '404.html'), notFoundPage().html);

writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${SITE.updated}</lastmod><priority>${p.pri}</priority></url>`).join('\n')}\n</urlset>\n`);

const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bingbot'];
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\n# Crawlers de IA generativa: permitidos explícitamente\n${bots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n')}\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

const u = (p) => `${SITE.url}${p}`;
writeFileSync(join(out, 'llms.txt'), `# Strata Factory

> Firma chilena de automatización con IA para empresas medianas y PyMEs de Chile y Latinoamérica. Base en Santiago. Implementa agentes de IA en WhatsApp, cobranza y conciliación automática, inventario y compras, postventa, lectura de documentos e integración con ERP (Defontana, Softland, Bsale, SAP Business One, Odoo, Siigo, Alegra, CONTPAQi), sin cambiar los sistemas del cliente. Atiende de forma remota en Chile, Perú, Colombia, México, Ecuador, Costa Rica y Panamá.

No publica tarifas: cada proyecto se cotiza con alcance, plazo y valor cerrados por escrito; la conversación inicial de 15 minutos no tiene costo. Última actualización: ${SITE.updatedHuman}.

## Servicios
${SERVICES.map((s) => `- [${s.name}](${u('/servicios/' + s.slug)}): ${s.card}`).join('\n')}

## Rubros
${SECTOR_PAGES.map((s) => `- [${s.name}](${u('/casos/' + s.slug)}): ${strip(s.h1)}`).join('\n')}

## Países
${Object.entries(COUNTRY_PAGES).map(([k, c]) => `- [Automatización con IA en ${c.name}](${u('/' + k)})`).join('\n')}

## Contacto
- WhatsApp: ${SITE.waHuman}
- Email: ${SITE.email}
- Contenido completo: ${u('/llms-full.txt')}
`);

const faqMd = (f) => f.map(([q, a]) => `**${q}**\n${strip(a)}`).join('\n\n');
writeFileSync(join(out, 'llms-full.txt'), [
  `# Strata Factory · contenido completo\n\nActualizado el ${SITE.updatedHuman}. Fuente: ${SITE.url}`,
  `## Preguntas frecuentes\n\n${faqMd(FAQ_HOME)}`,
  ...SERVICES.map((s) => `## ${s.name}\n${u('/servicios/' + s.slug)}\n\n${strip(s.answer)}\n\nTe pasa esto si:\n${s.who.map((x) => `- ${x}`).join('\n')}\n\nQué recibes:\n${s.does.map(([t, d]) => `- ${t}: ${d}`).join('\n')}\n\nResultados de referencia:\n${s.results.map(([n, t, src]) => `- ${n}: ${t} (${src})`).join('\n')}\n\n${faqMd(s.faq)}`),
  ...SECTOR_PAGES.map((s) => `## Rubro: ${s.name}\n${u('/casos/' + s.slug)}\n\n${strip(s.answer)}\n\nResultados de referencia:\n${s.results.map(([n, t, src]) => `- ${n}: ${t} (${src})`).join('\n')}\n\n${faqMd(s.faq)}`),
  ...Object.entries(COUNTRY_PAGES).map(([k, c]) => `## Automatización con IA en ${c.name}\n${u('/' + k)}\n\n${strip(c.answer)}\n\n${faqMd(c.faq)}`),
].join('\n\n---\n\n') + '\n');

console.log(`✔ ${pages.length + 1} páginas → public/`);
