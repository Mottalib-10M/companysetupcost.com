import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Compare all costs', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
/** Short labels for the top menu (one or two words, §10.3); full labels on the home page and in the footer. */
const GROUP_LABEL: Record<Group, string> = { register: 'Starting a company', names: 'Working on my own', close: 'Running or closing it' };
/** One line under each menu heading: the reader's situation (trame 2026-11-25). */
const GROUP_SUB: Record<Group, string> = { register: 'What it costs to register, country by country', names: 'Sole trader and business name', close: 'Yearly fees, late filing, closing' };
const GROUP_FULL: Record<Group, string> = { register: 'Register a company', names: 'Sole trader and business names', close: 'Yearly fees, penalties and closing' };
export const label = (id: string, _lang: Locale) => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
/** Short top menu (testers 2026-11-25): narrow pages stay on the home page, in the footer and in related links. */
const HORS_MENU = new Set(['register-company-name', 'trade-name-registration', 'strike-off-a-company']);
const inGroup = (g: Group, lang: Locale, court = false) => PAGES.filter((p) => p.group === g && !(court && HORS_MENU.has(p.id))).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale, court = true): Array<NavCategory & { sub?: string }> => GROUPS.map((g) => ({ label: (court ? GROUP_LABEL : GROUP_FULL)[g], ...(court ? { sub: GROUP_SUB[g] } : {}), links: inGroup(g, lang, court) })).filter((c) => c.links.length);
/** « Your country » in the menu: leads to that country's company page. */
const PAGE_PAYS: Array<[string, string]> = [['United Kingdom', 'register-a-limited-company'], ['Ireland', 'irish-company-registration'], ['Canada', 'canadian-company-registration'], ['Australia', 'australian-company-registration'], ['New Zealand', 'nz-company-registration']];
export const navChoix = (lang: Locale) => ({ label: 'Your country', choisir: 'Go to a country page', options: PAGE_PAYS.map(([label, id]) => ({ label, href: route(id, lang) })) });
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
