# astro-theme-polarbear

輕巧簡潔的 Astro 部落格主題，移植自 [hexo-theme-polarbear](https://github.com/frostfan/hexo-theme-polarbear)。

## 開始使用

需要 Node.js 22.23.4 以上。

```bash
npm install
npm run dev      # 開發伺服器
npm run build    # 輸出到 dist/
npm run preview  # 預覽建置結果
npm run check    # 型別檢查
```

部署前請修改：

1. `astro.config.mjs` 的 `site`（你的網址；部署在子路徑時再設定 `base`）
2. `src/site.config.ts` 的網站名稱、作者、選單等
3. `src/pages/about.md` 與 `public/favicon.ico`

## 寫文章

在 `src/content/posts/` 新增 Markdown 檔，檔名就是網址（`hello.md` → `/posts/hello/`）。

```markdown
---
title: 文章標題
date: 2026-12-20
description: 首頁摘要（選填）
tags: [Astro, 隨筆]
categories: [技術]
comments: true
draft: false
---

這段會顯示在首頁。

<!-- more -->

這段只有點進文章才看得到。
```

- 首頁優先顯示 `description`，其次是 `<!-- more -->` 之前的內容；兩者都沒有時只顯示標題。
- `draft: true` 的文章只在開發模式出現。
- 圖片可放在文章旁邊，用相對路徑引用。

## 設定

都在 `src/site.config.ts`：

| 欄位 | 說明 |
| --- | --- |
| `lang` | 內容語言，輸出到 `<html lang>` |
| `uiLanguage` | 介面文字：`en`、`zh-TW`、`zh-CN` |
| `utcOffset` | 文章 `date` 所用的時區，影響 Atom 的發佈時間 |
| `postsPerPage` | 首頁每頁文章數 |
| `themeColor` | `Default`、`Mint Green`、`Cobalt Blue`、`Hot Pink`、`Dark Violet` |
| `menu` | 導覽選單 |
| `widgets` | 首頁側欄：標籤、分類、自訂區塊 |
| `googleAnalytics`、`baiduAnalytics` | 統計碼，只在正式建置時輸出 |
| `disqusShortname` | Disqus 留言，按下按鈕才載入 |

## 訂閱與 sitemap

建置時會自動產生 `/atom.xml`（最新 10 篇全文）與 `/sitemap.xml`。

## 從 Hexo 搬家

把 `source/_posts/*.md` 複製到 `src/content/posts/` 即可，常見的 Hexo frontmatter 可直接使用。需要手動處理的地方：

- Hexo 標籤語法（如 `{% youtube %}`、`{% asset_img %}`）要改成 HTML 或 Markdown。
- 網址固定為 `/posts/<檔名>/`，與舊站不同時請設定轉址。檔名會轉成小寫；要指定網址可在 frontmatter 加上 `slug`。

## 致謝

- [hexo-theme-polarbear](https://github.com/frostfan/hexo-theme-polarbear)：原主題
- [hexo-theme-even](https://github.com/ahonn/hexo-theme-even)：原主題的基礎，作者 ahonn
- [Giuem](https://www.giuem.com)：樣式設計

MIT License
