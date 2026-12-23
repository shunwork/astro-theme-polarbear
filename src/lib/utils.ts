import { site } from '../site.config';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// frontmatter 的日期會被解析成 UTC，因此一律以 UTC 輸出，避免差一天
const pad = (n: number) => String(n).padStart(2, '0');
export const formatMonthDay = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${pad(d.getUTCDate())}`;
export const formatLong = (d: Date) => `${formatMonthDay(d)} ${d.getUTCFullYear()}`;
export const formatISO = (d: Date) => d.toISOString().slice(0, 10);

/** 含時區的完整時間：frontmatter 寫的是當地時間，補上實際時區 */
export const formatDateTime = (d: Date) => d.toISOString().replace('Z', site.utcOffset);

/** 為站內路徑加上 astro.config 的 base */
export const url = (path: string) =>
  /^([a-z]+:|\/\/|#)/i.test(path)
    ? path
    : `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
