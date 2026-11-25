/**
 * Official cost of a business over the years: registration, name, yearly return, closure.
 * Engine: lib/engine/index.ts (plan). Registry fees only, in the currency of each registry, never converted.
 * First render = build defaults; the shared link is read after hydration (§17.5).
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note } from '../calc/kit';
import MentionExemple from '../calc/MentionExemple';
import CountryChips from './CountryChips';
import { plan, money, COUNTRIES, COUNTRY_NAME, IN_NAME, C, type Country, type Structure, type Method } from '../../lib/engine/index';
import { readParams, updateURL } from '../../lib/url-state';

interface Props { id: string; lang: 'en'; methodHref?: string; country?: Country; lockCountry?: boolean; structure?: Structure; lockStructure?: boolean; years?: number; close?: boolean }

export const STRUCTURE_LABEL: Record<Structure, string> = {
  sole: 'Sole trader, own name',
  soleName: 'Sole trader with a business name',
  company: 'Limited company (Pty Ltd in Australia)',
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

export default function CostTool({ id, methodHref, country = 'uk', lockCountry = false, structure = 'company', lockStructure = false, years: y0 = 5, close: x0 = true }: Props) {
  const [c, setC] = useState<Country>(country);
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
    const pc = u.get('c'); if (!lockCountry && pc && (COUNTRIES as string[]).includes(pc)) setC(pc as Country);
    const ps = u.get('s'); if (!lockStructure && ps && ps in STRUCTURE_LABEL) setS(ps as Structure);
    const py = Number(u.get('y')); if (py > 0) setYears(py);
    if (u.get('m') === 'paper') setMethod('paper');
    if (u.get('r') === '1') setReserve(true);
    if (u.get('x') === '0') setClose(false);
  }, [lockCountry, lockStructure]);
  useEffect(() => { updateURL({ c: lockCountry ? undefined : c, s: lockStructure ? undefined : s, y: years, m: method === 'paper' ? 'paper' : undefined, r: reserve ? 1 : undefined, x: close ? undefined : 0 }); }, [c, s, years, method, reserve, close, lockCountry, lockStructure]);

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
        {lockCountry
          ? <div className="grid grid-rows-subgrid row-span-3 content-start gap-y-0"><span className="mb-1 block text-sm font-medium text-navy-700">Country</span><p data-fixe className="flex h-12 items-center rounded-lg border border-navy-200 bg-navy-50 px-3 text-navy-900">Set by this page: {COUNTRY_NAME[c]}</p></div>
          : <div className="sm:col-span-2"><CountryChips id={`${id}-c`} label="Pick your country" list={COUNTRIES} value={c} onChange={(v) => { setC(v); touch('c'); }} /></div>}
        {lockStructure
          ? <div className="grid grid-rows-subgrid row-span-3 content-start gap-y-0"><span className="mb-1 block text-sm font-medium text-navy-700">Business type</span><p data-fixe className="flex h-12 items-center rounded-lg border border-navy-200 bg-navy-50 px-3 text-navy-900">Set by this page: {STRUCTURE_LABEL[s]}</p></div>
          : <SelectField id={`${id}-s`} label="Business type" value={s} onChange={(v) => { setS(v as Structure); touch('s'); }} options={(Object.keys(STRUCTURE_LABEL) as Structure[]).map((o) => ({ value: o, label: STRUCTURE_LABEL[o] }))} />}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField id={`${id}-y`} label="How many years" value={years} onChange={(v) => { setYears(v); touch('y'); }} unit="years" min={1} max={50} help={company ? 'One yearly fee per year.' : 'Paid in set periods, cheapest mix.'} />
        {company
          ? <Toggle id={`${id}-x`} label="Close it at the end?" options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} value={close ? 'yes' : 'no'} onChange={(v) => { setClose(v === 'yes'); touch('x'); }} />
          : <div />}
      </div>
      {company && (
        <details className="rounded-lg border border-navy-200 px-3 py-2">
          <summary className="cursor-pointer text-sm font-semibold text-accent-700 underline">Change the other details (optional, usual choices already set) ▾</summary>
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

  const result = (
    <>
      <MentionExemple lang="en" touched={touched} suppose={`Example for a ${STRUCTURE_LABEL[s].toLowerCase()} in ${IN_NAME[c]} kept ${yearsTxt}`} />
      <Head label={`Official fees, ${COUNTRY_NAME[c]}, over ${yearsTxt}`} value={f(p.total)} sub={company ? `${f(p.start)} to start, about ${f(p.yearly)} a year${close ? `, ${f(p.end)} to close` : ''}` : p.total === 0 ? 'Nothing to pay to a registry to trade under your own name' : `${f(p.total)} for the business name, nothing else to a registry`} />
      {p.fellBack && <p className="mt-2 text-sm font-semibold text-navy-900">No paper route for some steps here: online fee shown.</p>}
      <Rows rows={p.lines.map((l) => [LINE_LABEL(l.key, s === 'company' ? c : (c === 'cafed' ? 'caon' : c), n), f(l.amount)] as [string, string])} />
      {p.notes.map((k) => <Note key={k}>{NOTE[k]}</Note>)}
      <details className="mt-3 text-sm text-navy-800">
        <summary className="cursor-pointer font-semibold text-accent-700 underline">Same choice in the other countries ▾</summary>
        <Rows rows={others} />
        <Note>Online fees, each in its own currency, not converted.</Note>
      </details>
      <p className="mt-3 text-sm font-semibold text-navy-900">Registry fees only. A company usually also pays an accountant and is taxed differently from a sole trader.</p>
      <Note>{methodHref && <a href={methodHref} className="underline">How we count</a>}</Note>
    </>
  );
  return <Shell id={id} form={form} result={result} />;
}
