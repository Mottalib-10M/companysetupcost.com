/** Direct link to the official service where the reader does the step himself (naive testers 2026-11-25: « where do I file? »). */
import type { Country } from '../../lib/engine/index';
type L = [string, string];
const CRO: L = ['CORE, the online service of the Irish CRO', 'https://core.cro.ie/'];
const OBR: L = ['the Ontario Business Registry', 'https://www.ontario.ca/page/ontario-business-registry'];
const NZ: L = ['the New Zealand Companies Office', 'https://companies-register.companiesoffice.govt.nz/'];
export const REGISTER: Record<Country, L> = {
  uk: ['Companies House on GOV.UK', 'https://www.gov.uk/register-a-company-online'],
  ie: CRO, cafed: ['Corporations Canada', 'https://www.ised-isde.canada.ca/site/corporations-canada/en/federal-incorporation'], caon: OBR,
  au: ['ASIC', 'https://asic.gov.au/for-business/registering-a-company/steps-to-register-a-company/'], nz: NZ,
};
export const SOLE: Record<Country, L> = {
  uk: ['GOV.UK (set up as a sole trader)', 'https://www.gov.uk/set-up-sole-trader'],
  ie: ['the Irish CRO (business names)', 'https://www.gov.ie/en/service/b90c1-registering-a-business-name'],
  cafed: OBR, caon: OBR,
  au: ['business.gov.au (free ABN)', 'https://business.gov.au/registrations/register-for-an-australian-business-number-abn'],
  nz: ['NZBN (free number for sole traders)', 'https://www.nzbn.govt.nz/get-an-nzbn/self-employed-or-sole-trader/'],
};
export const CLOSE: Record<Country, L> = {
  uk: ['GOV.UK (form DS01)', 'https://www.gov.uk/strike-off-your-company-from-companies-register/apply-to-strike-off'],
  ie: CRO, cafed: ['Corporations Canada', 'https://ised-isde.canada.ca/site/corporations-canada/en'], caon: OBR,
  au: ['ASIC (form 6010)', 'https://www.asic.gov.au/for-business-and-companies/companies/company-deregistration-and-winding-up/voluntary-deregistration-of-a-company'],
  nz: ['the Companies Office (removal)', 'https://companies-register.companiesoffice.govt.nz/help-centre/closing-a-company/applying-to-remove-your-company-from-the-register/'],
};
export const LATE: Partial<Record<Country, L>> = {
  uk: ['GOV.UK (late filing penalties)', 'https://www.gov.uk/annual-accounts/penalties-for-late-filing'],
  ie: CRO,
  au: ['ASIC (annual review)', 'https://www.asic.gov.au/for-business-and-companies/companies/company-annual-review/'],
};
export function Officiel({ link, verb = 'Do it yourself on' }: { link?: L; verb?: string }) {
  if (!link) return null;
  return <p className="mt-3"><a href={link[1]} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-lg bg-accent-700 px-3 py-2 text-sm font-semibold text-white hover:bg-accent-800">{verb} {link[0]} ↗</a></p>;
}
