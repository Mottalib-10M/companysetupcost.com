/**
 * Closing a company: registry fee to be struck off, the waiting time the registry publishes, and the fee to bring
 * the company back if an asset or a debt turns up later. Engine: closing (lib/engine/index.ts).
 */
import { useEffect, useState } from 'react';
import { Shell, Head, Rows, Note } from '../calc/kit';
import CountryChips, { useCountry, PickList } from './CountryChips';
import { Officiel, CLOSE } from './official';
import { closing, money, COUNTRIES, COUNTRY_NAME, IN_NAME, type Country } from '../../lib/engine/index';
import { updateURL } from '../../lib/url-state';

/** What each registry says about the wait, in its own words (sources on the page). */
const WAIT: Record<Country, string> = {
  uk: 'Closed 2 months after Companies House publishes a notice in the Gazette, if nobody objects',
  ie: 'Closed 90 days after the Irish registry (the CRO) publishes its notice, if nobody objects',
  cafed: 'A certificate of dissolution ends the corporation',
  caon: 'Ontario issues a certificate of dissolution once the articles are accepted',
  au: 'Deregistered 2 months after ASIC publishes its notice',
  nz: 'Public notice first; objections within 20 working days',
};
/** The registry's own name for the closing form, said in plain words first (testers: « DS01, H15? »). */
const FORM: Record<Country, string> = { uk: 'Closing form DS01', ie: 'Closing form H15', cafed: 'Articles of dissolution (closing form)', caon: 'Articles of dissolution (closing form)', au: 'Closing form 6010', nz: 'Online removal application' };
/** What to do, in order, in the chosen country: the only list of steps on the page (testers 2026-11-25). `{fee}` = registry fee. */
const STEPS: Record<Country, string[]> = {
  uk: ['Stop trading and pay every debt, tax included: the company must not have traded or changed its name in the last 3 months.', 'Fill in the closing form DS01 on GOV.UK and pay {fee}.', 'Within 7 days, send a copy to the directors, shareholders, staff and anyone the company owes.', 'Companies House publishes a notice in the Gazette and closes the company 2 months later if nobody objects.'],
  ie: ['Stop trading, pay every debt and make sure every annual return has been filed.', 'Ask Revenue (the Irish tax office), through its online service, for a letter saying it does not object to the closure.', 'The shareholders (often just you) sign a special resolution (a written decision to close) and you place a notice in a daily newspaper.', 'File the closing form H15 on the CRO website and pay {fee}. Do it within 30 days of the newspaper notice, and within 3 months of the resolution.', 'The CRO publishes its notice and closes the company 90 days later if nobody objects.'],
  cafed: ['Pay the debts and share out anything left between the shareholders.', 'The shareholders (often just you) approve the closure by special resolution (a formal vote).', 'File articles of dissolution (form 17) with Corporations Canada: {fee}.'],
  caon: ['Pay the debts and share out anything left between the shareholders.', 'The shareholders (often just you) approve the closure by special resolution (a formal vote).', 'File articles of dissolution on the Ontario Business Registry and pay {fee}.'],
  au: ['Check that all members agree, the company has stopped trading and owes nothing.', 'Send the closing form 6010 to ASIC and pay {fee}.', 'ASIC publishes a notice and closes the company 2 months later.'],
  nz: ['Make sure the company owes nothing and its annual returns are filed.', 'Ask Inland Revenue for a letter saying it does not object, and have the shareholders approve the removal.', 'Apply online to the Companies Office: {fee}.', 'A public notice follows; the company is removed if nobody objects within 20 working days.'],
};
interface Props { id: string; lang: 'en'; methodHref?: string; country?: Country }

export default function CloseTool({ id, methodHref, country }: Props) {
  const [cc, setC, remembered] = useCountry(country, COUNTRIES, () => touch('c'));
  const c: Country = cc || 'uk'; // shortcut: computed for the UK while no country is chosen, never shown
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }));
  useEffect(() => { updateURL({ c: cc || undefined }); }, [cc]);
  // The price first, no secondary question before it (testers 2026-11-25): paper fee and reopening fee are rows.
  const r = closing(c, 'online');
  const paper = closing(c, 'paper');
  const f = (x: number) => money(x, c, x % 1 ? 2 : 0);
  const fee = (x: number) => (x === 0 ? 'No fee' : f(x));
  const form = (
    <CountryChips id={`${id}-c`} label="Where is the company registered?" list={COUNTRIES} value={cc} remembered={remembered} onChange={(v) => { setC(v); touch('c'); }} />
  );
  const result = !cc ? (
    <PickList title="Choose the country. Registry fee to close a company that owes nothing:" onPick={(v) => { setC(v); touch('c'); }}
      rows={COUNTRIES.map((o) => { const x = closing(o, 'online').close; return [o, x === 0 ? 'No fee' : money(x, o, x % 1 ? 2 : 0)] as [Country, string]; })} />
  ) : (
    <>
      <Head label={`Registry fee to close, ${COUNTRY_NAME[c]}`} value={fee(r.close)} sub={WAIT[c]} />
      <Rows rows={[
        ['Form', FORM[c]],
        ['Fee online', fee(r.close)],
        ...(!paper.fellBack && paper.close !== r.close ? [['Fee on paper', fee(paper.close)] as [string, string]] : []),
      ]} />
      <p className="mt-4 text-sm font-semibold text-navy-900">What to do, in order, in {IN_NAME[c]}</p>
      <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-navy-900">{STEPS[c].map((t) => <li key={t}>{t.replace('{fee}', r.close === 0 ? 'no fee' : f(r.close))}</li>)}</ol>
      <Officiel link={CLOSE[c]} verb="File the closing form on" />
      <Note>{r.close === 0 ? 'No registry fee' : `${f(r.close)} is the registry fee only`}: {c === 'ie' ? 'the newspaper notice and ' : ''}an accountant for the final accounts and tax returns is extra. Only for a company that owes nothing. If it still owes money it cannot pay, it must go through a liquidator (a professional appointed to wind it up), at a far higher cost. {r.restore != null ? `Reopening the company later, if ever needed, costs ${f(r.restore)}: not part of closing. ` : ''}{methodHref && <a href={methodHref} className="underline">How we count</a>}</Note>
    </>
  );
  // 2026-11-26: Shell places the example mention at the top of the card, only once a country is shown.
  return <Shell id={id} form={form} result={result} lang="en" exemple={cc ? { touched: touched, champs: [{ options: [] }], suppose: `For a company that owes nothing, in ${IN_NAME[c]}` } : undefined} />;
}
