/**
 * One page (calculator or guide) = ONE data file in `src/content/pages/`. It carries the text, the FAQ, the
 * sources, the tool settings and the links; routes, menus, footer, sitemap, schemas and internal links read it.
 */
import type { SourceKey, Params } from './engine/params';
import type { Country } from './engine/index';

export type Lang = 'en';
export type Group = 'register' | 'names' | 'close';
/** Main tool of the page: `cost` (official cost over the years), `late` (late filing penalty), `close` (closing a company). */
export type Tool = 'cost' | 'late' | 'close';
export interface FAQ { q: string; a: string }

/** Writing tools passed to the body: internal links, amounts in the right currency, the engine. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  /** Amount in the currency of a country (A$, CA$, NZ$, £, €). */
  m: (n: number, c: Country, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 to 60 characters, key term first, year included (§11). */
  title: string;
  /** 150 to 160 characters. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Quotable block: ONE paragraph of at least 120 words (§21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  mini?: string;
  miniHref?: string;
  tool?: Tool;
  /** Tool settings for this page (default country, locked fields…). */
  outil?: Record<string, string | number | boolean | string[]>;
  related: string[];
  sources: SourceKey[];
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
