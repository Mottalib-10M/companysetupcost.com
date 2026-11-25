/** Shortcuts shared by the page files: the registry data and the engine, through the helpers. */
import type { Helpers } from '../lib/guide-types';
import type { Country } from '../lib/engine/index';
export const K = (h: Helpers) => {
  const c = h.P.countries as any;
  return {
    c, uk: c.uk.company, ie: c.ie.company, fed: c.cafed.company, on: c.caon.company, au: c.au.company, nz: c.nz.company,
    pl: (country: Country, years: number, close = true) => h.M.plan({ country, structure: 'company', years, method: 'online', close }),
    nm: (country: Country, years: number) => h.M.businessNameCost(country, years),
  };
};
