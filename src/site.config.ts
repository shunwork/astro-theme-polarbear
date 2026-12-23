import type { UILanguage } from './lib/i18n';

/** 主題色：[主色, 程式碼區塊背景色] */
export const themeColors = {
  Default: ['#4D89FB', '#F8F8F8'],
  'Mint Green': ['#16982B', '#f5f5f5'],
  'Cobalt Blue': ['#0047AB', '#f0f2f5'],
  'Hot Pink': ['#FF69B4', '#f8f5f5'],
  'Dark Violet': ['#9932CC', '#f5f4fa'],
} as const;

interface SiteConfig {
  title: string;
  description: string;
  author: string;
  /** 文章內容的語言，輸出到 <html lang> */
  lang: string;
  /** 介面文字的語言 */
  uiLanguage: UILanguage;
  /** 文章 date 所用的時區，例如 +08:00 */
  utcOffset: string;
  /** 建站年份，顯示於頁尾 */
  since: number;
  /** 首頁每頁文章數 */
  postsPerPage: number;
  themeColor: keyof typeof themeColors;
  menu: { label: string; href: string }[];
  widgets: {
    tags: boolean;
    categories: boolean;
    /** 自訂側欄區塊，content 可放 HTML；false 為停用 */
    custom: false | { title: string; content: string };
  };
  /** 留空即停用。統計碼只會在正式建置時輸出 */
  googleAnalytics: string;
  baiduAnalytics: string;
  disqusShortname: string;
}

export const site: SiteConfig = {
  title: 'Polar Bear',
  description: "Theme's Demo",
  author: 'Your Name',
  lang: 'zh-TW',
  uiLanguage: 'en',
  utcOffset: '+08:00',
  since: 2024,
  postsPerPage: 5,
  themeColor: 'Default',
  menu: [
    { label: 'Archives', href: '/archives/' },
    { label: 'About', href: '/about/' },
  ],
  widgets: {
    tags: true,
    categories: false,
    custom: false,
  },
  googleAnalytics: '',
  baiduAnalytics: '',
  disqusShortname: '',
};
