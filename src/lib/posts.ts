import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';
import { url } from './utils';

export type Post = CollectionEntry<'posts'>;
export type Taxonomy = 'tags' | 'categories';

export interface Term {
  name: string;
  slug: string;
  href: string;
  posts: Post[];
}

/** 所有文章，由新到舊。草稿只在開發模式出現 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postUrl = (post: Post) => url(`/posts/${post.id}/`);

export const totalPages = (posts: Post[]) => Math.max(1, Math.ceil(posts.length / site.postsPerPage));

const termSlug = (name: string) =>
  name
    .replace(/#/g, '-sharp')
    .replace(/[\s/\\?%]+/g, '-')
    .replace(/^[-.]+|-+$/g, '');

export const termUrl = (kind: Taxonomy, name: string) =>
  url(`/${kind}/${encodeURIComponent(termSlug(name))}/`);

/** 所有標籤或分類，依文章數由多到少 */
export async function getTerms(kind: Taxonomy): Promise<Term[]> {
  const terms = new Map<string, Term>();
  for (const post of await getPosts()) {
    for (const name of post.data[kind]) {
      const slug = termSlug(name);
      // 不分大小寫比對：macOS / Windows 上 Foo 與 foo 會寫到同一個資料夾
      const key = slug.toLowerCase();
      const term = terms.get(key);
      if (!slug) throw new Error(`「${name}」無法轉成網址，請改名（${kind}，${post.id}）`);
      if (term && term.name !== name) {
        throw new Error(`「${term.name}」與「${name}」的網址相同，請統一寫法（${kind}，${post.id}）`);
      }
      if (term) term.posts.push(post);
      else terms.set(key, { name, slug, href: termUrl(kind, name), posts: [post] });
    }
  }
  return [...terms.values()].sort((a, b) => b.posts.length - a.posts.length);
}
