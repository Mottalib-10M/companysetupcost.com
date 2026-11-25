import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'sole-trader-vs-limited-company', group: 'names', order: 4, tool: 'cost',
  outil: { country: 'uk', structure: 'company', years: 5 },
  related: ['sole-trader-registration', 'register-a-limited-company', 'how-to-start-a-business', 'close-a-business'],
  sources: ['ukStructures', 'auSole', 'chFees', 'croFees', 'asicFees', 'nzFees', 'isedFees'],
  en: {
    slug: 'sole-trader-vs-limited-company', nav: 'Sole trader or company', card: 'The registry bill of each structure over the years, in five countries.',
    title: 'Sole Trader vs Limited Company: Registry Costs Compared',
    description: 'Sole trader vs limited company: what each structure pays the registry to start, every year and to close, in the UK, Ireland, Canada, Australia and New Zealand.',
    h1: 'Sole trader or limited company: the registry costs over the years',
    intro: 'Sole trader vs limited company: switch the business type in the calculator and keep the same country and years: the difference is what the company costs the registry.',
    resume: (h) => {
      const { pl, c } = K(h);
      return `A sole trader and a limited company do not pay the same registry bill. Registering as a sole trader is free in the United Kingdom, Ireland, Canada, Australia and New Zealand, and only a business name costs money where a register exists. A limited company pays to register, pays a yearly filing fee and pays to close. Over five years, opened and closed, the company's registry fees come to ${h.m(pl('uk', 5).total, 'uk')} in the United Kingdom, ${h.m(pl('ie', 5).total, 'ie')} in Ireland, ${h.m(pl('cafed', 5).total, 'cafed')} federally in Canada, ${h.m(pl('caon', 5).total, 'caon')} in Ontario, ${h.m(pl('au', 5).total, 'au')} in Australia and ${h.m(pl('nz', 5).total, 'nz', 2)} in New Zealand. A sole trader with a business name pays ${h.m(h.M.businessNameCost('au', 5).amount, 'au')} over the same five years in Australia and ${h.m(c.ie.businessName.fee, 'ie')} in Ireland. These amounts are rarely what decides: the company limits personal liability and is taxed separately, while it needs annual accounts and usually an accountant. This page compares the registry costs only and does not give tax advice.`;
    },
    faqs: (h) => {
      const { pl } = K(h);
      return [
        { q: 'Is a limited company more expensive to run than a sole trader business?', a: `Yes, at the registry and beyond. The registry fees alone over five years are ${h.m(pl('uk', 5).total, 'uk')} in the United Kingdom and ${h.m(pl('au', 5).total, 'au')} in Australia, against nothing for a sole trader. Annual accounts and an accountant usually cost far more than the fees.` },
        { q: 'When does it make sense to switch from sole trader to company?', a: 'When the risk of personal liability grows, for example with staff, large contracts or borrowing, or when profits reach the level where company tax rates help. The tax point depends on the country and on how you pay yourself: an accountant can run the figures for your case.' },
        { q: 'Can a sole trader keep the same name when forming a company?', a: 'Usually, if the company name is available on the register. The business name registration, where one exists, should then be transferred or cancelled and the company registers the name in its own right. Contracts, bank accounts and licences move to the company one by one.' },
      ];
    },
    body: (h) => {
      const { pl } = K(h);
      const sn = (k: any) => h.M.plan({ country: k, structure: 'soleName', years: 5, method: 'online' });
      return `<h2>What matters more than the fees</h2>
<ul>
<li><strong>Liability.</strong> A sole trader answers for business debts with personal assets. A company's shareholders risk only what they put in, unless they have signed personal guarantees.</li>
<li><strong>Tax.</strong> A sole trader pays income tax on profits. A company pays company tax, and the owner then pays tax on salary or dividends. Which costs less depends on profit, country and pay.</li>
<li><strong>Paperwork.</strong> A company files accounts and a yearly return, keeps registers, and its directors have legal duties. A sole trader files a personal tax return.</li>
<li><strong>Privacy.</strong> A company's directors and owners appear on a public register.</li>
</ul>
<p>The ${h.src('ukStructures', 'GOV.UK guide to legal structures')} and the ${h.src('auSole', 'business.gov.au guide')} set out the same differences for their countries.</p>
<h2>Sole trader vs limited company over five years, in every country</h2>
${h.table(['Country', 'Sole trader, own name', 'Sole trader with a business name', 'Limited company, opened and closed'], h.M.COUNTRIES.map((k: any) => [h.M.COUNTRY_NAME[k], 'No fee', sn(k).total === 0 ? 'No fee' : h.m(sn(k).total, k === 'cafed' ? 'caon' : k), h.m(pl(k, 5).total, k)]), 'Registry fees over 5 years, online', ['l', 'r', 'r', 'r'])}
<p>For Canada, the federal row shows Ontario's business name fee, because sole proprietors register their name with the province.</p>
<h2>The cost of changing later</h2>
<p>Starting as a sole trader and forming a company later costs the company's registration fee at that point, no more. Closing a company to go back to sole trading costs its strike-off fee. Neither move is expensive at the registry; the work is in moving contracts, bank accounts and tax registrations. See ${h.a('close-a-business', 'close a business')} for the closing side.</p>`;
    },
  },
});
