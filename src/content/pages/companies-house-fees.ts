import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'companies-house-fees', group: 'close', order: 1, tool: 'cost', mini: 'late', miniHref: 'late-filing-penalties',
  outil: { country: 'uk', lockCountry: true, structure: 'company', lockStructure: true, years: 5 },
  related: ['register-a-limited-company', 'late-filing-penalties', 'strike-off-a-company', 'close-a-business'],
  sources: ['chFees', 'chNews', 'chLate', 'chConfirmation', 'chStrikeOff'],
  en: {
    slug: 'companies-house-fees', nav: 'Companies House charges', card: 'Every Companies House charge from February 2026, online and on paper.',
    title: 'Companies House Charges 2026: Every Fee, Online and Paper',
    description: 'Companies House charges in 2026: registration, confirmation statement, name change, charges, strike-off and restoration, online and paper, late penalties.',
    h1: 'Companies House charges in 2026: every fee in one table',
    intro: (h) => `Companies House charges for a private limited company, from ${h.date(h.P.countries.uk.feesFrom)}.`,
    resume: (h) => {
      const { uk, c, pl } = K(h);
      return `Companies House charges a limited company at four moments: when it registers, once a year, when it changes certain details, and when it closes. Since ${h.date(c.uk.feesFrom)}, registering online costs ${h.m(uk.register.online, 'uk')}, the yearly confirmation statement ${h.m(uk.annual.online, 'uk')}, a change of name ${h.m(uk.changeName.online, 'uk')}, registering a charge ${h.m(uk.charge.online, 'uk')} and a voluntary strike-off ${h.m(uk.close.online, 'uk')}. Paper filings cost more: ${h.m(uk.register.paper, 'uk')} to register and ${h.m(uk.annual.paper, 'uk')} for the confirmation statement. Annual accounts cost nothing to file, but filing them late triggers a penalty from ${h.m(c.uk.late.bands[0].fee, 'uk')} to ${h.m(c.uk.late.bands[3].fee, 'uk')}, doubled when accounts are late two years in a row. A company that files on time and online pays ${h.m(pl('uk', 5, false).total, 'uk')} to Companies House over its first five years. Restoring a company once it has been struck off costs ${h.m(uk.restore, 'uk')}, plus any filings and penalties it still owes.`;
    },
    faqs: (h) => {
      const { uk, c } = K(h);
      return [
        { q: 'What is the Companies House confirmation statement fee?', a: `${h.m(uk.annual.online, 'uk')} online or through software and ${h.m(uk.annual.paper, 'uk')} on paper. It is due at least once every 12 months, within 14 days of the review period ending. The fee is paid even when nothing about the company has changed. Filing it late is not fined directly, but it is an offence and can lead to the company being struck off.` },
        { q: 'Does Companies House charge to file annual accounts?', a: `No, filing accounts is free. The cost comes when they are late: ${h.m(c.uk.late.bands[0].fee, 'uk')} up to one month late, rising to ${h.m(c.uk.late.bands[3].fee, 'uk')} after six months for a private company, and doubled if the previous year's accounts were also late. The penalty is charged to the company automatically once the accounts arrive late.` },
        { q: 'Why did Companies House fees go up in 2026?', a: `Companies House raised its fees on ${h.date(c.uk.feesFrom)} to pay for its new duties, such as identity checks and policing the register, as announced in its news release. The online registration fee went from ${h.m(c.uk.previous.register, 'uk')} to ${h.m(uk.register.online, 'uk')}. The confirmation statement went up as well, which raises the yearly cost of every company.` },
      ];
    },
    body: (h) => {
      const { uk, c } = K(h);
      const r = (label: string, on: number | null, paper: number | null) => [label, on == null ? '–' : h.m(on, 'uk'), paper == null ? '–' : h.m(paper, 'uk')];
      return `<h2>All Companies House fees for a private limited company</h2>
${h.table(['Filing', 'Online or software', 'Paper'], [
  r('Register a company', uk.register.online, uk.register.paper),
  r('Register on the same day (software)', uk.sameDay, null),
  r('Confirmation statement, each year', uk.annual.online, uk.annual.paper),
  r('Change of company name', uk.changeName.online, uk.changeName.paper),
  r('Change of name on the same day', null, uk.changeNameSameDay),
  r('Register a charge', uk.charge.online, uk.charge.paper),
  r('Voluntary strike-off (DS01)', uk.close.online, uk.close.paper),
  r('Administrative restoration', null, uk.restore),
  r('Certified copy of a document', null, uk.certifiedCopy),
  r('Certified copy on the same day', null, uk.certifiedCopySameDay),
], `Read on the Companies House fee schedule, fees from ${h.date(c.uk.feesFrom)}`, ['l', 'r', 'r'])}
<p>The full list, including limited liability partnerships and overseas companies, is on the ${h.src('chFees', 'Companies House fee schedule')}. A limited liability partnership pays the same registration fees as a company.</p>
<h2>What is free</h2>
<p>Many filings cost nothing: annual accounts, appointing or removing a director, changing the registered office address, updating people with significant control, and searching the register. Free does not mean optional. A missing filing is an offence for the directors, and missing accounts lead to penalties and, in the end, to the company being struck off by Companies House itself.</p>
<h2>Late filing penalties on accounts</h2>
${h.table(['Accounts filed', 'Private company', 'Late two years running'], c.uk.late.bands.map((b: any, i: number) => [['Up to 1 month late', '1 to 3 months late', '3 to 6 months late', 'More than 6 months late'][i], h.m(b.fee, 'uk'), h.m(b.fee * c.uk.late.repeatMultiplier, 'uk')]), 'Penalties set by GOV.UK for a private company', ['l', 'r', 'r'])}
<p>The penalty is automatic. Companies House accepts an appeal only for a reason outside the company's control, such as a serious illness or a fire; forgetting, an accountant's delay or a lack of money are refused. ${h.a('late-filing-penalties', 'Late filing penalties')} compares the UK with Ireland and Australia.</p>
<h2>What the company really pays in a typical year</h2>
<p>A company that files online and on time pays one confirmation statement, ${h.m(uk.annual.online, 'uk')}, and nothing else to Companies House. The fees that make a difference are the late penalties and the one-off filings: a change of name, a charge from a lender, a restoration. The calculator above adds the registration, the yearly statements and the strike-off for the years you choose.</p>`;
    },
  },
});
