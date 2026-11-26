/**
 * Country of the calculators. Naive testers 2026-11-25: a list opened on « United Kingdom » read as « UK site », and a
 * grid of buttons pushed the calculator below the first screen. So: one list, EMPTY by default (« Choose your country »),
 * except on a country page, which starts from its own country. The reader's choice is remembered from page to page
 * (localStorage; private mode or blocked storage: the list simply starts empty again).
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import { COUNTRIES, COUNTRY_NAME, type Country } from '../../lib/engine/index';
import { readParams } from '../../lib/url-state';

// Same key and value as the mini-calculators (`remember: 'csc-pays'` in lib/mini-specs.ts): COUNTRIES index + 1.
const KEY = 'csc-pays';
const no = (c: Country) => String(COUNTRIES.indexOf(c) + 1);

/** First render = page country or empty (same HTML as the build); then the shared link, then the remembered choice. */
/** `onReader`: the country came from the reader (shared link or remembered choice), so the result is his, not an example. */
export function useCountry(page: Country | undefined, list: Country[], onReader?: () => void): [Country | '', (c: Country | '') => void, boolean] {
  const [c, setC] = useState<Country | ''>(page ?? '');
  const [remembered, setRemembered] = useState(false); // testers 2026-11-26: a country nobody picked on this page must say where it comes from
  useEffect(() => {
    const u = readParams(window.location.search).get('c') as Country | null;
    if (u && list.includes(u)) { setC(u); onReader?.(); return; }
    if (page) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* storage blocked */ }
    const s = saved ? COUNTRIES[Number(saved) - 1] : undefined;
    if (s && list.includes(s)) { setC(s); setRemembered(true); onReader?.(); }
  }, []);
  const choose = (v: Country | '') => {
    setC(v); setRemembered(false);
    try { if (v) localStorage.setItem(KEY, no(v)); } catch { /* storage blocked */ }
    if (v) window.dispatchEvent(new CustomEvent('csc-country', { detail: no(v) })); // the mini-calculators of the page follow
  };
  return [c, choose, remembered];
}

interface Props { id: string; label: string; list: Country[]; value: Country | ''; onChange: (c: Country | '') => void; remembered?: boolean }
export default function CountryChips({ id, label, list, value, onChange, remembered }: Props) {
  return (
    <SelectField id={id} label={label} value={value} onChange={(v) => onChange(v as Country | '')} help={remembered && value ? 'Your last choice on this site. Change it here.' : undefined}
      options={[{ value: '', label: 'Choose your country' }, ...list.map((c) => ({ value: c, label: COUNTRY_NAME[c] }))]} />
  );
}

/** Empty state of a calculator: the answer for every country at once, each row picks that country. */
/** `rows[i][2]`: what the total is made of, under the country (testers: « Ireland €165 » was read as the closing fee). */
export function PickList({ title, rows, onPick }: { title: string; rows: Array<[Country, string, string?]>; onPick: (c: Country) => void }) {
  return (
    <div data-attente>{/* waiting for the reader's country: no example figure yet (trame 2026-11-26 test) */}
      <p className="text-base font-semibold text-navy-900">{title}</p>
      <p className="mt-1 text-xs text-navy-700">Tap your country. Each total is in its own currency, not converted.</p>
      <ul className="mt-2 divide-y divide-accent-200">
        {rows.map(([c, v, d]) => (
          <li key={c}><button type="button" onClick={() => onPick(c)} className="flex min-h-11 w-full items-center justify-between gap-3 py-2 text-left text-sm text-navy-900 hover:underline">
            <span>{COUNTRY_NAME[c]}{d && <span className="block text-xs font-normal text-navy-700">{d}</span>}</span><span className="tabular-nums whitespace-nowrap font-semibold">{v} ›</span>
          </button></li>
        ))}
      </ul>
    </div>
  );
}
