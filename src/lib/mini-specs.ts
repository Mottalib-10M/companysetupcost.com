/** Mini-simulators (RECETTE §9.3). Every figure comes from the engine (lib/engine/index.ts), never a second calculation. */
import type { MiniSpec } from './mini-types';
import P from '../data/params-2026.json';

/** The one example of the whole site (params-2026.json `exemple`, 2026-11-26): same years and days on every page. */
const EX = P.exemple.valeurs;
import { plan, latePenalty, closing, businessNameCost, money, COUNTRIES, COUNTRY_NAME, IN_NAME, type Country } from './engine/index';

/** Country field (trame 2026-11-25): empty by default (« Choose your country », value 0), one number per country for the
 *  whole site (COUNTRIES index + 1, see paysNo), remembered from page to page under the key the main calculators share. */
export const paysNo = (c: Country) => COUNTRIES.indexOf(c) + 1;
const COUNTRY = (list: Country[] = COUNTRIES, rapides: Country[] = list.slice(0, 3)) => ({ id: 'c', label: 'Country', def: 0, choisir: 'Choose your country', options: list.map((c) => ({ value: String(paysNo(c)), label: COUNTRY_NAME[c] })), rapides: rapides.map((c) => String(paysNo(c))), remember: 'csc-pays' });
const pick = (_list: Country[], v: number) => COUNTRIES[Math.round(v) - 1];
const yrs = (n: number) => `${n} ${n === 1 ? 'year' : 'years'}`;
const YEARS = () => ({ id: 'y', label: 'How long you keep it', def: EX.y, unit: 'years', max: 50 });
const YESNO = [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }];

/** Company over N years in one country (one page per country). */
const company = (c: Country): (() => MiniSpec) => () => ({
  title: `${COUNTRY_NAME[c]}: a company over the years`, cta: 'Full calculator with every option',
  inputs: [YEARS(), { id: 'x', label: 'Include the fee to close it at the end?', def: EX.x, options: YESNO }],
  exemple: (v) => `Example for a company in ${IN_NAME[c]} kept ${yrs(Math.round(v.y))}`,
  run: (v) => {
    const n = Math.max(1, Math.round(v.y || 1));
    const p = plan({ country: c, structure: 'company', years: n, method: 'online', close: v.x === 1 });
    return { head: [`Official fees over ${yrs(n)}`, money(p.total, c, 0)], rows: [['To register', money(p.start, c)], ['Yearly fees in total', money(p.yearlyTotal, c)], ...(v.x === 1 ? [['To close', p.end === 0 ? 'No fee' : money(p.end, c)] as [string, string]] : [])] };
  },
});

/** Late filing penalty, default country by page; compared with the fee for filing on time. */
const LATE_L: Country[] = ['uk', 'ie', 'au'];
const ON_TIME: Record<string, string> = { uk: 'Annual accounts filed on time (the yearly fee to stay registered is paid separately)', ie: 'Annual return fee, paid every year anyway', au: 'Annual review fee, paid every year anyway' };
const lateFor = (): MiniSpec => ({
  title: 'If you file late: the penalty', cta: 'Late penalties in detail',
  inputs: [COUNTRY(LATE_L), { id: 'd', label: 'Days late', def: EX.d, unit: 'days', max: 3650 }],
  exemple: (v) => (Math.round(v.d) === 0 ? `Example for a filing made on time in ${IN_NAME[pick(LATE_L, v.c)]}` : `Example for a filing ${Math.round(v.d)} days late in ${IN_NAME[pick(LATE_L, v.c)]}`),
  run: (v) => {
    const c = pick(LATE_L, v.c); const d = Math.max(0, Math.round(v.d || 0)); const r = latePenalty(c, d);
    const onTime = c === 'uk' ? 'No fee for the accounts' : money(plan({ country: c, structure: 'company', years: 1, method: 'online' }).yearlyTotal, c);
    const band = (x: number) => money(latePenalty(c, x).amount, c, 0);
    const steps: Array<[string, string]> = c === 'uk' ? [['Up to 1 month late', band(1)], ['1 to 3 months late', band(60)], ['3 to 6 months late', band(150)], ['More than 6 months late', band(300)]] : c === 'ie' ? [['1 day late', band(1)], ['Ceiling per return', band(10000)]] : [['Within 1 month of the due date', band(1)], ['More than 1 month late', band(60)]];
    return { head: [d === 0 ? 'On time: no penalty' : c === 'uk' ? 'Penalty for late annual accounts' : c === 'ie' ? 'Late fee on the annual return' : 'Late fee on the annual review', money(r.amount, c, 0)], rows: [[ON_TIME[c], onTime], ...steps] };
  },
});

const SPECS: Record<string, () => MiniSpec> = {
  co_uk: company('uk'), co_ie: company('ie'), co_cafed: company('cafed'), co_caon: company('caon'), co_au: company('au'), co_nz: company('nz'),
  /** Sole trader against a company, same country, same years. */
  sole_vs_co: () => ({
    title: 'Sole trader or company: the registry bill', cta: 'Compare every country',
    inputs: [COUNTRY(), YEARS()],
    exemple: (v) => `Example for ${IN_NAME[pick(COUNTRIES, v.c)]} over ${yrs(Math.round(v.y))}`,
    run: (v) => {
      const c = pick(COUNTRIES, v.c); const n = Math.max(1, Math.round(v.y || 1));
      const co = plan({ country: c, structure: 'company', years: n, method: 'online', close: true });
      const sn = plan({ country: c, structure: 'soleName', years: n, method: 'online' });
      return { head: ['A company costs more than trading in your own name by', money(co.total, c, 0)], rows: [[`${c === 'au' ? 'Pty Ltd' : 'Limited'} company, closed at the end`, money(co.total, c)], ['Sole trader with a business name', money(sn.total, sn.lines.length ? (c === 'cafed' ? 'caon' : c) : c)], ['Sole trader, own name', money(0, c)]], alert: 'Registry fees only: a company usually also pays an accountant and is taxed differently.' };
    },
  }),
  /** Business name over N years: Australia, Ireland, Ontario. */
  bizname: () => {
    const L: Country[] = ['au', 'ie', 'caon'];
    return {
      title: 'A business name over the years', cta: 'All the business name rules',
      inputs: [COUNTRY(L), YEARS()],
      exemple: (v) => `Example for ${IN_NAME[pick(L, v.c)]} over ${yrs(Math.round(v.y))}`,
      run: (v) => {
        const c = pick(L, v.c); const n = Math.max(1, Math.round(v.y || 1)); const b = businessNameCost(c, n);
        return { head: [`Business name for ${yrs(n)}`, money(b.amount, c, 0)], rows: [['Cost per year', money(b.amount / n, c)]] };
      },
    };
  },
  late: lateFor, late_ie: lateFor, late_au: lateFor,
  /** Closing a company. */
  close: () => ({
    title: 'Closing a company: fee and safety net', cta: 'How to close, country by country',
    inputs: [COUNTRY()],
    exemple: (v) => `Example for a company that owes nothing, in ${IN_NAME[pick(COUNTRIES, v.c)]}`,
    run: (v) => {
      const c = pick(COUNTRIES, v.c); const r = closing(c, 'online');
      return { head: ['Registry fee to close', r.close === 0 ? 'No fee' : money(r.close, c)], rows: [['Fee to restore it later', r.restore != null ? money(r.restore, c) : 'No flat fee published']] };
    },
  }),
};

export function getSpec(kind: string, _lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs : aucun mini-simulateur « ${kind} » — à décrire dans src/lib/mini-specs.ts`);
  return f();
}
