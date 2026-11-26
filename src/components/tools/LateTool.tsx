/**
 * Late filing penalty: UK company accounts (Companies House bands), Irish annual return (CRO daily fee),
 * Australian annual review (ASIC late fees). Engine: latePenalty (lib/engine/index.ts).
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note } from '../calc/kit';
import CountryChips, { useCountry, PickList } from './CountryChips';
import { Officiel, LATE as OFFICIAL } from './official';
import { C, latePenalty, money, COUNTRY_NAME, IN_NAME, type Country } from '../../lib/engine/index';
import { readParams, updateURL } from '../../lib/url-state';
import P from '../../data/params-2026.json';

const LATE: Country[] = ['uk', 'ie', 'au'];
const WHAT: Record<string, string> = {
  uk: 'Annual accounts of a private limited company, filed late at Companies House',
  ie: 'Annual return (form B1) filed late at the CRO',
  au: 'Annual review fee paid late, or company details updated late, at ASIC',
};
interface Props { id: string; lang: 'en'; methodHref?: string; country?: Country; days?: number }

export default function LateTool({ id, methodHref, country, days: d0 = P.exemple.valeurs.d }: Props) {
  const [cc, setC, remembered] = useCountry(country, LATE, () => touch('c'));
  const c: Country = cc || 'uk'; // shortcut: computed for the UK while no country is chosen, never shown
  const [days, setDays] = useState(d0);
  const [repeat, setRepeat] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }));
  useEffect(() => {
    const u = readParams(window.location.search);
    const pd = Number(u.get('d')); if (pd > 0) setDays(pd);
    if (u.get('r') === '1') setRepeat(true);
  }, []);
  useEffect(() => { updateURL({ c: cc || undefined, d: days, r: repeat ? 1 : undefined }); }, [cc, days, repeat]);
  const n = Math.max(0, Math.round(days || 0));
  const r = latePenalty(c, n, c === 'uk' && repeat);
  const f = (x: number, cc: Country = c) => money(x, cc, 0);
  const ieL: any = (C('ie') as any).late;
  const steps: Array<[string, string]> = c === 'uk'
    ? [['Up to 1 month late', f(latePenalty('uk', 1, repeat).amount)], ['1 to 3 months', f(latePenalty('uk', 60, repeat).amount)], ['3 to 6 months', f(latePenalty('uk', 150, repeat).amount)], ['More than 6 months', f(latePenalty('uk', 300, repeat).amount)]]
    : c === 'ie'
      ? [['Late fee', `${f(ieL.initial)}, plus ${f(ieL.perDay)} for each day late`], ['After 30 days', f(latePenalty('ie', 30).amount)], ['The most it can reach, per return', f(latePenalty('ie', 10000).amount)]]
      : [['Within 1 month of the due date', f(latePenalty('au', 1).amount)], ['More than 1 month', f(latePenalty('au', 60).amount)]];
  const form = (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <CountryChips id={`${id}-c`} label="Country" list={LATE} value={cc} remembered={remembered} onChange={(v) => { setC(v); touch('c'); }} />
        <NumberField id={`${id}-d`} label="Days late" value={days} onChange={(v) => { setDays(v); touch('d'); }} unit="days" min={0} max={3650} help="Count from the deadline to the day it reaches the registry." />
      </div>
      {c === 'uk' && <div className="grid gap-4 sm:grid-cols-2"><Toggle id={`${id}-r`} label="Accounts also late last year?" options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} value={repeat ? 'yes' : 'no'} onChange={(v) => { setRepeat(v === 'yes'); touch('r'); }} /></div>}
    </>
  );
  const result = !cc ? (
    <PickList title={`Choose your country. Penalty for a filing ${n} days late (only these three charge one):`} onPick={(v) => { setC(v); touch('c'); }}
      rows={LATE.map((o) => [o, money(latePenalty(o, n).amount, o, 0)] as [Country, string])} />
  ) : (
    <>
      <Head label={`Late penalty, ${COUNTRY_NAME[c]}`} value={f(r.amount)} sub={n === 0 ? 'On time: no penalty' : c === 'ie' && r.amount < ieL.max ? `${WHAT[c]}: ${f(ieL.initial)} + ${f(ieL.perDay)} × ${n} days` : WHAT[c]} />
      {c === 'uk' && repeat && n > 0 && <p className="mt-2 text-sm font-semibold text-navy-900">Doubled: accounts late two years in a row.</p>}
      <Rows rows={steps} />
      <Officiel link={OFFICIAL[c]} verb="Official rules:" />
      <Note>{c === 'uk' ? 'Companies House sends the penalty notice on its own; you can appeal only with a reason outside your control.' : c === 'ie' ? 'The CRO adds the late fee when the return is filed.' : 'ASIC charges the late fee on top of the annual review fee.'} {methodHref && <a href={methodHref} className="underline">How we count</a>}</Note>
    </>
  );
  // 2026-11-26: Shell places the example mention at the top of the card, only once a country is shown.
  return <Shell id={id} form={form} result={result} lang="en" exemple={cc ? { touched: touched.d ? touched : {}, champs: [{}], suppose: `Example for a filing ${n} days late in ${IN_NAME[c]}` } : undefined} />;
}
