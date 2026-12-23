import { site } from '../site.config';

const strings = {
  en: {
    archives: 'Archives',
    tags: 'Tags',
    categories: 'Categories',
    prev: 'Prev',
    next: 'Next',
    prevPost: 'Prev',
    nextPost: 'Next',
    readMore: 'Read more',
    backToTop: 'Back to top',
    loadComments: 'Load Disqus comments',
    categoryCount: (n: number) =>
      n === 0 ? 'No Categories' : n === 1 ? '1 Category In Total' : `${n} Categories In Total`,
  },
  'zh-TW': {
    archives: '彙整',
    tags: '標籤',
    categories: '分類',
    prev: '上一頁',
    next: '下一頁',
    prevPost: '上一篇',
    nextPost: '下一篇',
    readMore: '閱讀全文',
    backToTop: '回到頂端',
    loadComments: '載入 Disqus 留言',
    categoryCount: (n: number) => (n === 0 ? '尚無分類' : `目前共 ${n} 個分類`),
  },
  'zh-CN': {
    archives: '归档',
    tags: '标签',
    categories: '分类',
    prev: '上一页',
    next: '下一页',
    prevPost: '上一篇',
    nextPost: '下一篇',
    readMore: '阅读全文',
    backToTop: '回到顶部',
    loadComments: '加载 Disqus 评论',
    categoryCount: (n: number) => (n === 0 ? '暂无分类' : `目前共计 ${n} 个分类`),
  },
};

export type UILanguage = keyof typeof strings;

export const t = strings[site.uiLanguage];
