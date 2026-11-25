import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'late-filing-penalties', group: 'close', order: 2, tool: 'late',
  outil: { country: 'uk', days: 45 },
  related: ['companies-house-fees', 'irish-company-registration', 'australian-company-registration', 'close-a-business'],
  sources: ['chLate', 'croFees', 'asicReview', 'chFees'],
  en: {
    slug: 'late-filing-penalties', nav: 'Late filing penalties', card: 'What a late accounts, annual return or annual review costs, day by day.',
    title: 'Late Filing Penalty 2026: UK Accounts, CRO and ASIC Fees',
    description: 'Late filing penalty calculator 2026: Companies House accounts, Irish CRO annual returns and ASIC annual review late fees, by days late, with the rules.',
    h1: 'Late filing penalties: what a late return costs, by days late',
    intro: 'Type how many days late the filing is: you see the penalty the registry adds, under its own published rules.',
    resume: (h) => {
      const { c } = K(h);
      return `Registries charge little to file on time and a great deal to file late. In the United Kingdom, Companies House fines a private company ${h.m(c.uk.late.bands[0].fee, 'uk')} for accounts up to one month late, ${h.m(c.uk.late.bands[1].fee, 'uk')} up to three months, ${h.m(c.uk.late.bands[2].fee, 'uk')} up to six months and ${h.m(c.uk.late.bands[3].fee, 'uk')} beyond, and doubles the penalty when accounts are late two years in a row. In Ireland, the Companies Registration Office adds ${h.m(c.ie.late.initial, 'ie')} plus ${h.m(c.ie.late.perDay, 'ie')} for each day late to an annual return (${h.m(h.M.latePenalty('ie', 1).amount, 'ie')} after one day), up to ${h.m(c.ie.late.max, 'ie')} per return. In Australia, ASIC charges ${h.m(c.au.late.withinMonth, 'au')} when the annual review fee or a change of details is up to one month late and ${h.m(c.au.late.afterMonth, 'au')} after that, on top of the fee itself. Canada and New Zealand charge no late fee on the annual return, but a company that does not file is struck off. The penalty falls on the company, and appeals succeed only for reasons outside its control.`;
    },
    faqs: (h) => {
      const { c } = K(h);
      return [
        { q: 'Can I appeal a Companies House late filing penalty?', a: 'Yes, in writing, but Companies House accepts only reasons outside the company’s control, such as the death or serious illness of a director, or an event like a fire or flood. A busy period, an accountant’s delay or not knowing the deadline are refused. Filing the accounts remains required either way.' },
        { q: 'What happens if an Irish company files its annual return late?', a: `The CRO adds a late filing fee of ${h.m(c.ie.late.initial, 'ie')}, then ${h.m(c.ie.late.perDay, 'ie')} a day, capped at ${h.m(c.ie.late.max, 'ie')} per return. A company that keeps failing to file can be struck off the register, and its directors can be prosecuted. The fee runs per return, so several late years add up.` },
        { q: 'What is the ASIC late fee for an annual review?', a: `${h.m(c.au.late.withinMonth, 'au')} if the annual review fee is paid up to one month after it was due, and ${h.m(c.au.late.afterMonth, 'au')} after that, on top of the ${h.m(c.au.company.annual.online, 'au')} fee. The same late fees apply when a change of company details is notified late.` },
      ];
    },
    body: (h) => {
      const { c } = K(h);
      return `<h2>United Kingdom: penalties on late accounts</h2>
<p>A private company files its first accounts within 21 months of registration and then within 9 months of the end of each financial year. The confirmation statement has no penalty of its own, but not filing it is an offence and can lead Companies House to strike the company off. The penalty on accounts depends on how late they arrive:</p>
${h.table(['Accounts filed', 'Penalty', 'If late the year before too'], c.uk.late.bands.map((b: any, i: number) => [['Up to 1 month late', '1 to 3 months late', '3 to 6 months late', 'More than 6 months late'][i], h.m(b.fee, 'uk'), h.m(b.fee * c.uk.late.repeatMultiplier, 'uk')]), 'Private company, set out on GOV.UK', ['l', 'r', 'r'])}
<p>The bands follow the calendar: a filing due on the 30th that arrives on the 1st of the month after is one month late. The calculator counts a month as 31 days in the reader's favour; at the edge of a band, check the exact date on ${h.src('chLate', 'GOV.UK')}.</p>
<h2>Ireland: a daily fee with a ceiling</h2>
<p>Every Irish company files an annual return (form B1) with the CRO each year, made up to its annual return date, and pays ${h.m(c.ie.company.annual.online, 'ie')}. When the return arrives late, the CRO adds ${h.m(c.ie.late.initial, 'ie')} plus ${h.m(c.ie.late.perDay, 'ie')} for each day late (${h.m(h.M.latePenalty('ie', 1).amount, 'ie')} after one day), until the fee reaches ${h.m(c.ie.late.max, 'ie')}. ${h.table(['Days late', 'Late fee'], [1, 30, 90, 180, 360].map((d) => [String(d), h.m(h.M.latePenalty('ie', d).amount, 'ie')]), 'CRO late filing fee on an annual return', ['l', 'r'])}</p>
<h2>Australia: two steps</h2>
<p>An Australian company pays its annual review fee within two months of its review date. ASIC charges ${h.m(c.au.late.withinMonth, 'au')} if it is up to one month late and ${h.m(c.au.late.afterMonth, 'au')} beyond, as set out on the ${h.src('asicReview', 'ASIC annual review page')}. The same late fees apply when changes to company details are not notified within 28 days.</p>
<h2>Canada and New Zealand</h2>
<p>Corporations Canada, Ontario and the New Zealand Companies Office charge no late fee on the annual return. They use a harsher tool: a company that stops filing can be dissolved or removed from the register, and its assets then pass to the state. Restoring it costs more than all the late fees above.</p>
<h2>How to avoid them</h2>
<ul>
<li>Note the deadline on the day the company is registered: the first accounts and the first return come sooner than most people expect.</li>
<li>Sign up for the registry's email reminders where they exist.</li>
<li>File the return yourself if the accountant is late: the yearly filing takes a few minutes online.</li>
</ul>`;
    },
  },
});
