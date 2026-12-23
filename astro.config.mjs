import { defineConfig } from 'astro/config';

export default defineConfig({
  // 部署前請改成你的網址（canonical、Open Graph、Atom、sitemap 都會用到）
  site: 'https://example.com',
  // 若部署在子路徑（例如 GitHub Pages 專案頁），取消註解並修改
  // base: '/my-blog',

  // Astro 7 預設的 'jsx' 會移除行內元素之間的空白，這個版型需要保留
  compressHTML: true,
  markdown: {
    // 原主題的程式碼配色就是 Solarized
    shikiConfig: { theme: 'solarized-light' },
  },
});
