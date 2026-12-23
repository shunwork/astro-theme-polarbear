import type { APIContext } from 'astro';
import { getPosts, getTerms, postUrl } from '../lib/posts';
import { formatISO, url } from '../lib/utils';
import { escapeXml, xmlResponse } from '../lib/xml';

// src/pages 下的 Markdown 獨立頁面（例如 about.md）會自動列入
const pages = Object.keys(import.meta.glob('./**/*.md')).map((file) =>
  url(`${file.slice(1).replace(/(\/index)?\.md$/, '')}/`),
);

export async function GET({ site: origin }: APIContext) {
  const posts = await getPosts();
  const terms = [...(await getTerms('categories')), ...(await getTerms('tags'))];
  const entries: { path: string; lastmod?: string }[] = [
    { path: url('/') },
    ...posts.map((post) => ({ path: postUrl(post), lastmod: formatISO(post.data.date) })),
    ...[url('/archives/'), url('/categories/'), ...pages, ...terms.map((term) => term.href)].map((path) => ({ path })),
  ];
  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(({ path, lastmod }) => {
    const loc = escapeXml(new URL(path, origin).href);
    return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
  })
  .join('\n')}
</urlset>`);
}
