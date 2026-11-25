/**
 * Closing a company: registry fee to be struck off, the waiting time the registry publishes, and the fee to bring
 * the company back if an asset or a debt turns up later. Engine: closing (lib/engine/index.ts).
 */
import { useEffect, useState } from 'react';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note } from '../calc/kit';
import MentionExemple from '../calc/MentionExemple';
import CountryChips, { useCountry, PickList } from './CountryChips';
import { Officiel, CLOSE } from './official';
import { closing, money, COUNTRIES, COUNTRY_NAME, IN_NAME, type Country, type Method } from '../../lib/engine/index';
import { readParams, updateURL } from '../../lib/url-state';

/** What each registry says about the wait, in its own words (sources on the page). */
const WAIT: Record<Country, string> = {
  uk: 'Struck off once the 2 months in the Gazette notice have passed, if nobody objects',
  ie: 'The CRO strikes it off after form H15 and its notice period',
  cafed: 'A certificate of dissolution ends the corporation',
  caon: 'Ontario issues a certificate of dissolution once the articles are accepted',
  au: 'Deregistered 2 months after ASIC publishes its notice',
  nz: 'Public notice first; objections within 20 working days',
};
const FORM: Record<Country, string> = { uk: 'Form DS01', ie: 'Form H15', cafed: 'Articles of dissolution', caon: 'Articles of dissolution', au: 'Form 6010', nz: 'Online removal application' };
interface Props { id: string; lang: 'en'; methodHref?: string; country?: Country }

export default function CloseTool({ id, methodHref, country }: Props) {
  const [cc, setC] = useCountry(country, COUNTRIES);
  const c: Country = cc || 'uk'; // shortcut: computed for the UK while no country is chosen, never shown
  const [method, setMethod] = useState<Method>('online');
  const [back, setBack] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }));
  useEffect(() => {
    const u = readParams(window.location.search);
    if (u.get('m') === 'paper') setMethod('paper');
    if (u.get('b') === '1') setBack(true);
  }, []);
  useEffect(() => { updateURL({ c: cc || undefined, m: method === 'paper' ? 'paper' : undefined, b: back ? 1 : undefined }); }, [cc, method, back]);
  const r = closing(c, method);
  const f = (x: number) => money(x, c, x % 1 ? 2 : 0);
  const total = r.close + (back && r.restore != null ? r.restore : 0);
  const form = (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <CountryChips id={`${id}-c`} label="Where is the company registered?" list={COUNTRIES} value={cc} onChange={(v) => { setC(v); touch('c'); }} />
        <Toggle id={`${id}-m`} label="How you apply" options={[{ value: 'online', label: 'Online' }, { value: 'paper', label: 'Paper' }]} value={method} onChange={(v) => { setMethod(v as Method); touch('m'); }} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Toggle id={`${id}-b`} label="Might you reopen it later?" options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} value={back ? 'yes' : 'no'} onChange={(v) => { setBack(v === 'yes'); touch('b'); }} />
      </div>
    </>
  );
  const result = !cc ? (
    <PickList title="Choose the country. Registry fee to close a company that owes nothing:" onPick={(v) => { setC(v); touch('c'); }}
      rows={COUNTRIES.map((o) => { const x = closing(o, 'online').close; return [o, x === 0 ? 'No fee' : money(x, o, x % 1 ? 2 : 0)] as [Country, string]; })} />
  ) : (
    <>
      <MentionExemple lang="en" touched={touched} suppose={`Example for a company that owes nothing, in ${IN_NAME[c]} closed ${method === 'paper' ? 'on paper' : 'online'}`} />
      <Head label={`Registry fee to close, ${COUNTRY_NAME[c]}`} value={r.close === 0 ? 'No fee' : f(r.close)} rappel={r.close === 0 ? 'No fee' : f(r.close)} sub={WAIT[c]} />
      {r.fellBack && <p className="mt-2 text-sm font-semibold text-navy-900">No paper route here: online fee shown.</p>}
      <Rows rows={[
        ['Application', FORM[c]],
        ['Fee to close', r.close === 0 ? 'No fee' : f(r.close)],
        ['Fee to reopen it later (restoration)', r.restore != null ? f(r.restore) : 'No fixed fee published'],
        ...(back && r.restore != null ? [['Close, then reopen', f(total), true] as [string, string, boolean]] : []),
      ]} />
      {back && r.restore == null && <Note>This registry publishes no flat fee to reopen a company: it has its own procedure.</Note>}
      <Officiel link={CLOSE[c]} verb="Apply directly with" />
      <Note>Only for a company that owes nothing. If it still owes money it cannot pay, it must go through a liquidator (a professional appointed to wind it up), at a far higher cost. {methodHref && <a href={methodHref} className="underline">How we count</a>}</Note>
    </>
  );
  return <Shell id={id} form={form} result={result} />;
}
