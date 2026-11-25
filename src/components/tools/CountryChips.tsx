/** Country picker as visible buttons (naive testers 2026-11-25: a closed dropdown on « United Kingdom » read as « UK site »). */
import { COUNTRY_NAME, type Country } from '../../lib/engine/index';
interface Props { id: string; label: string; list: Country[]; value: Country; onChange: (c: Country) => void }
export default function CountryChips({ id, label, list, value, onChange }: Props) {
  return (
    <div role="radiogroup" aria-labelledby={`${id}-label`}>
      <span id={`${id}-label`} className="mb-1 block text-sm font-semibold text-navy-900">{label}</span>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {list.map((c) => (
          <button key={c} type="button" role="radio" aria-checked={value === c} onClick={() => onChange(c)}
            className={`min-h-11 rounded-lg px-3 py-2 text-left text-sm font-semibold ${value === c ? 'bg-accent-600 text-white' : 'border border-navy-300 bg-white text-navy-900 hover:bg-navy-50'}`}>
            {value === c ? `✓ ${COUNTRY_NAME[c]}` : COUNTRY_NAME[c]}
          </button>
        ))}
      </div>
    </div>
  );
}
