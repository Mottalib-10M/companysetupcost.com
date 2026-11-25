import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Compare all costs', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
/** Short labels for the top menu (one or two words, §10.3); full labels on the home page and in the footer. */
const GROUP_LABEL: Record<Group, string> = { register: 'Register', names: 'Sole trader', close: 'Fees & closing' };
const GROUP_FULL: Record<Group, string> = { register: 'Register a company', names: 'Sole trader and business names', close: 'Yearly fees, penalties and closing' };
export const label = (id: string, _lang: Locale) => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
/** Short top menu (testers 2026-11-25): narrow pages stay on the home page, in the footer and in related links. */
const HORS_MENU = new Set(['register-company-name', 'trade-name-registration', 'strike-off-a-company']);
const inGroup = (g: Group, lang: Locale, court = false) => PAGES.filter((p) => p.group === g && !(court && HORS_MENU.has(p.id))).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale, court = true): NavCategory[] => GROUPS.map((g) => ({ label: (court ? GROUP_LABEL : GROUP_FULL)[g], links: inGroup(g, lang, court) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
