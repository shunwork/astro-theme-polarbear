import type { APIContext } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import { getPosts, postUrl } from '../lib/posts';
import { formatDateTime, url } from '../lib/utils';
import { escapeXml, xmlResponse } from '../lib/xml';
import { site } from '../site.config';

/** 只輸出最新的幾篇（全文） */
const LIMIT = 10;

export async function GET({ site: origin }: APIContext) {
  const abs = (path: string) => new URL(path, origin).href;
  const posts = (await getPosts()).slice(0, LIMIT);
  const container = await AstroContainer.create();

  const entries = await Promise.all(
    posts.map(async (post) => {
      const { title, date, description, tags, categories } = post.data;
      const { Content } = await render(post);
      // 閱讀器沒有網站的網域，站內的圖片與連結要改成完整網址
      const html = (await container.renderToString(Content)).replace(
        /\b(src|href)="(\/(?!\/)[^"]*)"/g,
        (_, attr, path) => `${attr}="${abs(path)}"`,
      );
      const link = escapeXml(abs(postUrl(post)));
      return `  <entry>
    <title>${escapeXml(title)}</title>
    <link href="${link}"/>
    <id>${link}</id>
    <published>${formatDateTime(date)}</published>
    <updated>${formatDateTime(date)}</updated>
${description ? `    <summary>${escapeXml(description)}</summary>\n` : ''}${[...categories, ...tags]
        .map((term) => `    <category term="${escapeXml(term)}"/>\n`)
        .join('')}    <content type="html">${escapeXml(html)}</content>
  </entry>`;
    }),
  );

  const home = escapeXml(abs(url('/')));
  return xmlResponse(
    `<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(site.title)}</title>
${site.description ? `  <subtitle>${escapeXml(site.description)}</subtitle>\n` : ''}  <link href="${escapeXml(abs(url('/atom.xml')))}" rel="self"/>
  <link href="${home}"/>
  <id>${home}</id>
  <updated>${posts[0] ? formatDateTime(posts[0].data.date) : new Date().toISOString()}</updated>
  <author><name>${escapeXml(site.author)}</name></author>
${entries.join('\n')}
</feed>`,
    'application/atom+xml',
  );
}
