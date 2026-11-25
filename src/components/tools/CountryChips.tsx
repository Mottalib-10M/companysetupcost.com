/**
 * Country of the calculators. Naive testers 2026-11-25: a list opened on « United Kingdom » read as « UK site », and a
 * grid of buttons pushed the calculator below the first screen. So: one list, EMPTY by default (« Choose your country »),
 * except on a country page, which starts from its own country. The reader's choice is remembered from page to page
 * (localStorage; private mode or blocked storage: the list simply starts empty again).
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import { COUNTRY_NAME, type Country } from '../../lib/engine/index';
import { readParams } from '../../lib/url-state';

const KEY = 'csc-country';

/** First render = page country or empty (same HTML as the build); then the shared link, then the remembered choice. */
/** `onReader`: the country came from the reader (shared link or remembered choice), so the result is his, not an example. */
export function useCountry(page: Country | undefined, list: Country[], onReader?: () => void): [Country | '', (c: Country | '') => void] {
  const [c, setC] = useState<Country | ''>(page ?? '');
  useEffect(() => {
    const u = readParams(window.location.search).get('c') as Country | null;
    if (u && list.includes(u)) { setC(u); onReader?.(); return; }
    if (page) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* storage blocked */ }
    if (saved && list.includes(saved as Country)) { setC(saved as Country); onReader?.(); }
  }, []);
  const choose = (v: Country | '') => {
    setC(v);
    try { if (v) localStorage.setItem(KEY, v); } catch { /* storage blocked */ }
    if (v) window.dispatchEvent(new CustomEvent('csc-country', { detail: v })); // the mini-calculators of the page follow
  };
  return [c, choose];
}

interface Props { id: string; label: string; list: Country[]; value: Country | ''; onChange: (c: Country | '') => void }
export default function CountryChips({ id, label, list, value, onChange }: Props) {
  return (
    <SelectField id={id} label={label} value={value} onChange={(v) => onChange(v as Country | '')}
      options={[{ value: '', label: 'Choose your country' }, ...list.map((c) => ({ value: c, label: COUNTRY_NAME[c] }))]} />
  );
}

/** Empty state of a calculator: the answer for every country at once, each row picks that country. */
export function PickList({ title, rows, onPick }: { title: string; rows: Array<[Country, string]>; onPick: (c: Country) => void }) {
  return (
    <div>
      <p className="text-base font-semibold text-navy-900">{title}</p>
      <p className="mt-1 text-xs text-navy-700">Tap your country. Each total is in its own currency, not converted.</p>
      <ul className="mt-2 divide-y divide-accent-200">
        {rows.map(([c, v]) => (
          <li key={c}><button type="button" onClick={() => onPick(c)} className="flex min-h-11 w-full items-center justify-between gap-3 py-2 text-left text-sm text-navy-900 hover:underline">
            <span>{COUNTRY_NAME[c]}</span><span className="tabular-nums whitespace-nowrap font-semibold">{v} ›</span>
          </button></li>
        ))}
      </ul>
    </div>
  );
}
