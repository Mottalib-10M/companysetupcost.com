/**
 * Moteur : coût officiel d'une entreprise (registre seulement) sur une durée, dans six registres.
 * Toutes les valeurs viennent de `data/params-2026.json` ; rien n'est tapé ici.
 */
import { P } from './params';

export type Country = 'uk' | 'ie' | 'cafed' | 'caon' | 'au' | 'nz';
export type Structure = 'sole' | 'soleName' | 'company';
export type Method = 'online' | 'paper';
export const COUNTRIES: Country[] = ['uk', 'ie', 'cafed', 'caon', 'au', 'nz'];

type CountryData = (typeof P.countries)[Country];
export const C = (c: Country) => P.countries[c] as CountryData & Record<string, any>;

export const COUNTRY_NAME: Record<Country, string> = {
  uk: 'United Kingdom', ie: 'Ireland', cafed: 'Canada (federal)', caon: 'Canada (Ontario)', au: 'Australia', nz: 'New Zealand',
};

/** Country name after « in » / « for »: « the United Kingdom ». */
export const IN_NAME: Record<Country, string> = { ...COUNTRY_NAME, uk: 'the United Kingdom' };

/** Montant d'un acte selon le canal ; si le canal papier n'existe pas, on retombe sur le canal en ligne (et on le dit). */
export function fee(v: { online: number | null; paper: number | null } | undefined, method: Method): { amount: number; fellBack: boolean } {
  if (!v) return { amount: 0, fellBack: false };
  if (method === 'paper' && v.paper != null) return { amount: v.paper, fellBack: false };
  return { amount: v.online ?? 0, fellBack: method === 'paper' };
}

/** Le pays d'enregistrement du nom commercial d'une entreprise individuelle (le fédéral canadien n'en tient pas : Ontario). */
export const soleCountry = (c: Country): Country => (c === 'cafed' ? 'caon' : c);

/** Coût minimal d'un nom commercial tenu `years` années. Australie : combinaison la moins chère de périodes d'1 an et de 3 ans. */
export function businessNameCost(c: Country, years: number): { amount: number; renewals: number; plan: string } {
  const y = Math.max(1, Math.ceil(years));
  const b: any = (C(soleCountry(c)) as any).businessName;
  if (!b) return { amount: 0, renewals: 0, plan: 'none' };
  if (b.y1 != null) {
    // AU : best = min sur k blocs de 3 ans + reste en blocs d'1 an (ou un bloc de 3 ans de plus)
    let best = Infinity; let plan = '';
    for (let k = 0; k <= Math.ceil(y / 3); k++) {
      const reste = Math.max(0, y - 3 * k);
      const cost = k * b.y3 + reste * b.y1;
      if (cost < best) { best = cost; plan = `${k}x3+${reste}x1`; }
    }
    const [k3, k1] = plan.split('+').map((s) => Number(s.split('x')[0]));
    return { amount: best, renewals: k3 + k1 - 1, plan };
  }
  if (b.years == null) return { amount: b.fee, renewals: 0, plan: 'once' };
  const n = Math.ceil(y / b.years);
  return { amount: n * b.fee, renewals: n - 1, plan: `${n}x${b.years}` };
}

export interface PlanInput { country: Country; structure: Structure; years: number; method: Method; reserveName?: boolean; sameDay?: boolean; close?: boolean; specialPurpose?: boolean }
export interface Line { key: string; amount: number; when: 'start' | 'yearly' | 'end' }
export interface Plan { currency: string; locale: string; lines: Line[]; start: number; yearly: number; yearlyTotal: number; end: number; total: number; perYear: number; years: number; fellBack: boolean; notes: string[] }

/** Le cœur : création + nom + frais annuels (une échéance par année de vie) + fermeture. */
export function plan(i: PlanInput): Plan {
  const years = Math.max(1, Math.min(50, Math.round(i.years)));
  const c = i.structure === 'company' ? i.country : soleCountry(i.country);
  const d: any = C(c);
  const lines: Line[] = []; const notes: string[] = []; let fellBack = false;
  if (i.structure === 'company') {
    const co = d.company;
    if (i.sameDay && co.sameDay) lines.push({ key: 'registerSameDay', amount: co.sameDay, when: 'start' });
    else { const f = fee(co.register, i.method); fellBack ||= f.fellBack; lines.push({ key: 'register', amount: f.amount, when: 'start' }); }
    if (i.sameDay && co.express) lines.push({ key: 'express', amount: co.express, when: 'start' });
    if (i.reserveName) {
      if (co.nameReservation != null) lines.push({ key: 'nameReservation', amount: co.nameReservation, when: 'start' });
      else if (co.nameReport != null) lines.push({ key: 'nameReport', amount: co.nameReport, when: 'start' });
      else notes.push('noReservation');
    }
    const a = i.specialPurpose && co.annualSpecial != null ? { amount: co.annualSpecial, fellBack: false } : fee(co.annual, i.method);
    fellBack ||= a.fellBack;
    lines.push({ key: i.specialPurpose && co.annualSpecial != null ? 'annualSpecial' : 'annual', amount: a.amount * years, when: 'yearly' });
    if (i.close) { const f = fee(co.close, i.method); fellBack ||= f.fellBack; lines.push({ key: 'close', amount: f.amount, when: 'end' }); }
  } else {
    lines.push({ key: 'soleRegister', amount: 0, when: 'start' });
    if (i.structure === 'soleName') {
      const b = businessNameCost(c, years);
      if (d.businessName) lines.push({ key: 'businessName', amount: b.amount, when: b.renewals > 0 ? 'yearly' : 'start' });
      else notes.push('noNameRegister');
    }
    if (i.country === 'cafed') notes.push('soleOntario');
  }
  const sum = (w: Line['when']) => lines.filter((l) => l.when === w).reduce((s, l) => s + l.amount, 0);
  const start = sum('start'); const yearlyTotal = sum('yearly'); const end = sum('end');
  const total = start + yearlyTotal + end;
  return { currency: d.currency, locale: d.locale, lines, start, yearly: yearlyTotal / years, yearlyTotal, end, total, perYear: total / years, years, fellBack, notes };
}

/** Pénalité de retard. UK : comptes annuels d'une société privée (barème par mois, doublé si 2 années de suite). IE : déclaration annuelle (fixe + par jour, plafond). AU : revue annuelle (≤ 1 mois / > 1 mois). */
export function latePenalty(c: Country, daysLate: number, repeat = false): { amount: number; band: string } {
  const l: any = (C(c) as any).late;
  if (!l || daysLate <= 0) return { amount: 0, band: 'none' };
  if (l.kind === 'bands') {
    // « jusqu'à 1 mois » : 31 jours ; 3 mois : 92 jours ; 6 mois : 183 jours (mois calendaires les plus longs, au bénéfice du lecteur).
    const b = l.bands.find((x: any) => daysLate <= Math.ceil(x.months * 30.5)) ?? l.bands[l.bands.length - 1];
    return { amount: b.fee * (repeat ? l.repeatMultiplier : 1), band: `<=${b.months}m` };
  }
  if (l.kind === 'daily') return { amount: Math.min(l.max, l.initial + l.perDay * Math.ceil(daysLate)), band: daysLate * l.perDay + l.initial >= l.max ? 'max' : 'daily' };
  if (l.kind === 'two-step') return daysLate <= 31 ? { amount: l.withinMonth, band: 'within' } : { amount: l.afterMonth, band: 'after' };
  return { amount: 0, band: 'none' };
}

/** Fermeture : frais de radiation, et ce que coûterait de faire revivre la société si un actif est oublié. */
export function closing(c: Country, method: Method) {
  const co: any = C(c).company;
  const f = fee(co.close, method);
  return { close: f.amount, fellBack: f.fellBack, restore: co.restore ?? null, revokeIntent: co.revokeIntent ?? null, currency: C(c).currency, locale: C(c).locale };
}

/** Le pays le moins cher sur la même durée, pour la ligne comparative du résultat (§17.2). */
export function cheapest(i: Omit<PlanInput, 'country'>): { country: Country; total: number }[] {
  return COUNTRIES.map((country) => ({ country, total: plan({ ...i, country }).total }));
}

export function money(n: number, c: Country, decimals?: number): string {
  const d = C(c);
  const dec = decimals ?? (Number.isInteger(n) ? 0 : 2);
  // en-GB partout : A$, CA$, NZ$ restent distincts sur une page qui compare cinq pays.
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: d.currency, minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);
}
