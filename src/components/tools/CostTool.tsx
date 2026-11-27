/**
 * Official cost of a business over the years: registration, name, yearly return, closure.
 * Engine: lib/engine/index.ts (plan). Registry fees only, in the currency of each registry, never converted.
 * First render = build defaults; the shared link is read after hydration (§17.5).
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note } from '../calc/kit';
import CountryChips, { useCountry, PickList } from './CountryChips';
import { Officiel, REGISTER, SOLE } from './official';
import { plan, money, businessNameCost, COUNTRIES, COUNTRY_NAME, IN_NAME, C, type Country, type Structure, type Method } from '../../lib/engine/index';
import { readParams, updateURL } from '../../lib/url-state';
import P from '../../data/params-2026.json';

interface Props { id: string; lang: 'en'; methodHref?: string; country?: Country; structure?: Structure; years?: number; close?: boolean; /** Sole trader vs company page: the difference is the headline. */ compare?: boolean }

export const STRUCTURE_LABEL: Record<Structure, string> = {
  sole: 'Sole trader, own name',
  soleName: 'Sole trader with a business name',
  company: 'Limited company',
};
const LINE_LABEL = (key: string, c: Country, years: number): string => ({
  register: `Registration with ${C(c).registry}`,
  registerSameDay: 'Same-day registration',
  express: 'Express service (decision within 4 business hours)',
  nameReservation: 'Company name reservation',
  nameReport: 'Corporate name pre-approval report',
  annual: `Yearly fee to stay registered × ${years} (${c === 'uk' ? 'confirmation statement' : c === 'au' ? 'ASIC annual review' : 'annual return'})`,
  annualSpecial: `Yearly fee to stay registered × ${years} (special purpose company)`,
  close: `Fee to close the company (${c === 'uk' ? 'strike-off, form DS01' : c === 'au' ? 'deregistration' : c === 'ie' ? 'strike-off, form H15' : c === 'nz' ? 'removal from the register' : 'dissolution'})`,
  soleRegister: 'Registering as a sole trader',
  businessName: c === 'au' ? 'Business name (ASIC)' : c === 'ie' ? 'Business name (CRO)' : 'Business name (Ontario, 5-year periods)',
} as Record<string, string>)[key] ?? key;

const NOTE: Record<string, string> = {
  noReservation: 'This registry has no paid name reservation: the name is checked when you register.',
  noNameRegister: 'No business name register here: a trading name costs nothing to the registry.',
  soleOntario: 'Sole proprietors do not register federally in Canada: the business name figures are Ontario’s.',
};

/** How the business name total is made (testers: « where does A$202 come from? »). */
function bizNote(c: Country, n: number): string {
  const k = c === 'cafed' ? 'caon' : c; const b: any = (C(k) as any).businessName; const m = (x: number) => money(x, k, 0);
  if (!b) return '';
  // Tour 08 (T2): « 1 × 3 years at A$108, the cheapest mix » was not understood; said as registrations paid.
  if (b.y1 != null) { const [k3, k1] = businessNameCost(k, n).plan.split('+').map((s) => Number(s.split('x')[0])); const reg = (q: number, y: number, x: number) => `${q === 1 ? 'one' : q} ${y}-year registration${q === 1 ? '' : 's'} at ${m(x)}${q === 1 ? '' : ' each'}`; return `Business name: ${[k3 ? reg(k3, 3, b.y3) : '', k1 ? reg(k1, 1, b.y1) : ''].filter(Boolean).join(' + ')}, the cheapest way to cover ${n} ${n === 1 ? 'year' : 'years'}.`; }
  return b.years ? `Business name: ${m(b.fee)} for each ${b.years}-year period.` : `Business name: ${m(b.fee)}, paid once.`;
}

export default function CostTool({ id, methodHref, country, structure = 'company', years: y0 = P.exemple.valeurs.y, close: x0 = P.exemple.valeurs.x === 1, compare = false }: Props) {
  const [cc, setC, remembered] = useCountry(country, COUNTRIES, () => touch('c'));
  const c: Country = cc || 'uk'; // shortcut: figures computed for the UK while no country is chosen, never shown
  const [s, setS] = useState<Structure>(structure);
  const [years, setYears] = useState(y0);
  const [method, setMethod] = useState<Method>('online');
  const [reserve, setReserve] = useState(false);
  const [sameDay, setSameDay] = useState(false);
  const [special, setSpecial] = useState(false);
  const [close, setClose] = useState(x0);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }));

  useEffect(() => {
    const u = readParams(window.location.search);
    const ps = u.get('s'); if (ps && ps in STRUCTURE_LABEL) setS(ps as Structure);
    const py = Number(u.get('y')); if (py > 0) setYears(py);
    if (u.get('m') === 'paper') setMethod('paper');
    if (u.get('r') === '1') setReserve(true);
    if (u.get('x') === '0') setClose(false);
  }, []);
  useEffect(() => { updateURL({ c: cc || undefined, s, y: years, m: method === 'paper' ? 'paper' : undefined, r: reserve ? 1 : undefined, x: close ? undefined : 0 }); }, [cc, s, years, method, reserve, close]);

  const n = Math.max(1, Math.min(50, Math.round(years || 1)));
  const company = s === 'company';
  const co: any = C(c).company;
  const p = plan({ country: c, structure: s, years: n, method, reserveName: reserve, sameDay, close, specialPurpose: special });
  const f = (x: number, cc: Country = c) => money(x, cc, 0);
  const others = COUNTRIES.filter((o) => o !== c).map((o) => [COUNTRY_NAME[o], f(plan({ country: o, structure: s, years: n, method: 'online', reserveName: false, close }).total, o)] as [string, string]);
  const yearsTxt = `${n} ${n === 1 ? 'year' : 'years'}`;

  const form = (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <CountryChips id={`${id}-c`} label="Country" list={COUNTRIES} value={cc} remembered={remembered} onChange={(v) => { setC(v); touch('c'); }} />
        {/* 2026-11-26: three choices, shown as buttons (a short list hid the other two types). */}
        <Toggle id={`${id}-s`} label="Business type" value={s} onChange={(v) => { setS(v as Structure); touch('s'); }} options={(['company', 'soleName', 'sole'] as Structure[]).map((o) => ({ value: o, label: o === 'company' ? (cc === 'au' ? 'Pty Ltd company' : 'Limited company') : o === 'soleName' ? 'Sole trader, business name' : 'Sole trader, own name' }))} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField id={`${id}-y`} label="How many years" value={years} onChange={(v) => { setYears(v); touch('y'); }} unit={n === 1 ? 'year' : 'years'} min={1} max={50} help={company ? 'One yearly fee per year.' : s === 'soleName' ? 'If the name must be renewed within these years, the renewal fee is counted.' : undefined} />
        {company
          ? <Toggle id={`${id}-x`} label={cc ? `Include the ${f(C(c).company.close.online)} fee to close it one day?` : 'Include the fee to close it one day?'} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} value={close ? 'yes' : 'no'} onChange={(v) => { setClose(v === 'yes'); touch('x'); }} />
          : <div />}
      </div>
      {company && (
        <details className="rounded-lg border border-navy-200 px-3 py-2">
          <summary className="cursor-pointer text-sm font-semibold text-accent-700 underline">More options: paper filing, name reservation (optional) ▾</summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Toggle id={`${id}-m`} label="How you file" options={[{ value: 'online', label: 'Online' }, { value: 'paper', label: 'Paper' }]} value={method} onChange={(v) => { setMethod(v as Method); touch('m'); }} />
            <Toggle id={`${id}-r`} label={co.nameReservation != null ? 'Reserve the name first?' : co.nameReport != null ? 'Name pre-approval report?' : 'Reserve the name first?'} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} value={reserve ? 'yes' : 'no'} onChange={(v) => { setReserve(v === 'yes'); touch('r'); }} />
            {(co.sameDay != null || co.express != null) && <Toggle id={`${id}-sd`} label={co.sameDay != null ? 'Same-day registration?' : 'Express service?'} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} value={sameDay ? 'yes' : 'no'} onChange={(v) => { setSameDay(v === 'yes'); touch('sd'); }} />}
            {co.annualSpecial != null && <Toggle id={`${id}-sp`} label="Special purpose company?" options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} value={special ? 'yes' : 'no'} onChange={(v) => { setSpecial(v === 'yes'); touch('sp'); }} />}
          </div>
        </details>
      )}
    </>
  );

  const result = !cc ? (
    <PickList title={`Choose your country. Official fees for a ${STRUCTURE_LABEL[s].toLowerCase()} over ${yearsTxt}${company && close ? ', closing fee included' : ''}:`} onPick={(v) => { setC(v); touch('c'); }}
      rows={COUNTRIES.map((o) => { const q = plan({ country: o, structure: s, years: n, method: 'online', reserveName: false, close: company && close }); return [o, f(q.total, o), company ? `${f(q.start, o)} to open, ${f(q.yearly, o)} a year${close ? `, ${f(q.end, o)} to close` : ''}` : undefined] as [Country, string, string?]; })} />
  ) : (
    <>
      {compare && <div className="mb-4 rounded-lg border border-accent-300 bg-white p-3"><p className="text-sm font-medium text-navy-700">{`In ${IN_NAME[c]}, over ${yearsTxt}, a ${c === 'au' ? 'Pty Ltd' : 'limited'} company costs more than trading in your own name by`}</p><p className="tabular-nums text-3xl font-bold text-navy-900">{f(plan({ country: c, structure: 'company', years: n, method: 'online', reserveName: false, close }).total)}</p><p className="text-sm text-navy-800">{`Sole trader: ${f(0)} in your own name, ${f(plan({ country: c, structure: 'soleName', years: n, method: 'online' }).total, c === 'cafed' ? 'caon' : c)} with a business name.`}</p></div>}
      {/* Sole trader vs company page: the difference box above is the headline, the same total is not repeated (testers 2026-11-26). */}
      {!compare && <Head label={`Official fees, ${COUNTRY_NAME[c]}, over ${yearsTxt}`} value={f(p.total)} sub={company ? `${f(p.start)} to start, ${f(p.yearly)} a year${close ? `, ${f(p.end)} to close` : ''}` : p.total === 0 ? 'Nothing to pay to a registry to trade under your own name' : `${f(p.total)} for the business name, nothing else to a registry`} />}
      {p.fellBack && <p className="mt-2 text-sm font-semibold text-navy-900">No paper route for some steps here: online fee shown.</p>}
      <Rows rows={p.lines.map((l) => [LINE_LABEL(l.key, s === 'company' ? c : (c === 'cafed' ? 'caon' : c), n), f(l.amount)] as [string, string])} />
      {p.notes.map((k) => <Note key={k}>{NOTE[k]}</Note>)}
      <p className="mt-4 text-sm font-semibold text-navy-900">Same {yearsTxt}, each business type:</p>
      <Rows rows={(['company', 'soleName', 'sole'] as Structure[]).map((o) => [o === 'company' ? `${c === 'au' ? 'Pty Ltd company' : 'Limited company'}${close ? ', closed at the end' : ''}` : STRUCTURE_LABEL[o], f(plan({ country: c, structure: o, years: n, method: 'online', reserveName: false, close }).total, o === 'soleName' && c === 'cafed' ? 'caon' : c), o === s] as [string, string, boolean])} />
      {c !== 'uk' && c !== 'nz' && <Note>{bizNote(c, n)}</Note>}
      <details className="mt-3 text-sm text-navy-800">
        <summary className="cursor-pointer font-semibold text-accent-700 underline">Compare with the other countries ▾</summary>
        <Rows rows={others} />
        <Note>Online fees, each in its own currency, not converted.</Note>
      </details>
      <Officiel link={(company ? REGISTER : SOLE)[c]} verb="Register directly with" />
      <p className="mt-3 text-sm font-semibold text-navy-900">Registry fees only. Not counted: an accountant, often a company's biggest yearly cost (ask for a quote before you decide), and tax, which differs from a sole trader's.</p>
      {company && <p className="mt-2 text-sm"><a href={`/en/close-a-business/?c=${c}`} className="font-semibold text-accent-700 underline">Closing a company in {IN_NAME[c]}? Fee and steps →</a></p>}
      <Note>{methodHref && <a href={methodHref} className="underline">How we count</a>}</Note>
    </>
  );
  // 2026-11-26: Shell places the example mention at the top of the card, only once a country is shown.
  return <Shell id={id} form={form} result={result} lang="en" exemple={cc ? { touched: touched, champs: [{}, { options: [] }], suppose: `Example for a ${(c === 'au' && company ? 'Pty Ltd company' : STRUCTURE_LABEL[s].toLowerCase())} in ${IN_NAME[c]} kept ${yearsTxt}` } : undefined} />;
}
