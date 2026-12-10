// Gera dist/sitemap.xml depois do build: páginas fixas + todos os artigos publicados no Sanity.
import { writeFileSync } from 'node:fs';

const SITE = 'https://monteo.com.br';
const PROJECT = '5ved96b8';
const DATASET = 'production';

const fixas = [
  '/',
  '/sobre-a-monteo',
  '/cliente',
  '/profissionais-de-consorcio',
  '/seja-parceiro',
  '/seja-franqueado',
  '/contato',
  '/noticias',
  '/na-imprensa',
  '/investidores',
  '/medicos',
];

const query = `*[_type == "noticia" && defined(slug.current) && !(_id in path("drafts.**"))]{ "slug": slug.current, "data": coalesce(_updatedAt, publicadoEm) }`;
const url = `https://${PROJECT}.api.sanity.io/v2024-01-01/data/query/${DATASET}?query=${encodeURIComponent(query)}`;

let artigos = [];
try {
  const res = await fetch(url);
  const json = await res.json();
  artigos = json.result || [];
} catch (e) {
  console.warn('[sitemap] Não consegui buscar os artigos no Sanity:', e.message);
}

const hoje = new Date().toISOString().slice(0, 10);
const item = (loc, lastmod) =>
  `  <url><loc>${SITE}${loc}</loc><lastmod>${lastmod}</lastmod></url>`;

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...fixas.map((p) => item(p, hoje)),
  ...artigos.map((a) => item(`/noticias/${a.slug}`, (a.data || hoje).slice(0, 10))),
  '</urlset>',
  '',
].join('\n');

writeFileSync('dist/sitemap.xml', xml);
console.log(`[sitemap] ${fixas.length} páginas fixas + ${artigos.length} artigos`);
