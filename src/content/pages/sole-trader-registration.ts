import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'sole-trader-registration', group: 'names', order: 1, tool: 'cost', mini: 'sole_vs_co', miniHref: 'sole-trader-vs-limited-company',
  outil: { country: 'au', structure: 'soleName', years: 5 },
  related: ['register-a-business-name', 'sole-trader-vs-limited-company', 'how-to-start-a-business', 'australian-company-registration'],
  sources: ['auAbn', 'auSole', 'nzNzbn', 'ieRevenue', 'ieBusinessName', 'onFees', 'ukSole'],
  en: {
    slug: 'sole-trader-registration', nav: 'Sole trader registration', card: 'ABN, NZBN, Revenue, Ontario: registering as a sole trader is free, the name is not.',
    title: 'Sole Trader Registration 2026: Free, Except Business Names',
    description: 'Sole trader registration in 2026 across Australia, New Zealand, Ireland, Canada and the UK: the free tax and business number steps, and the business name fees.',
    h1: 'Sole trader registration: what is free and what is not',
    intro: 'Registering as a sole trader costs nothing at any registry in the five countries. Only a business name has a fee. Pick the country and the years.',
    resume: (h) => {
      const { c } = K(h);
      return `Sole trader registration is free in every country this site covers, because a sole trader is not a separate legal person: you register yourself with the tax office, not a business with a registry. In Australia you apply for an Australian Business Number, free, and register for GST once turnover reaches the threshold. In New Zealand no registration is needed beyond your IRD number; a New Zealand Business Number is free and optional. In Ireland you register with Revenue for income tax, free. In Ontario a sole proprietor needs no registration under their own name. In the United Kingdom you register with HMRC for Self Assessment once trading income goes over ${h.m(c.uk.soleThreshold, 'uk')} a year. What costs money is a business name, where a register exists: ${h.m(c.au.businessName.y1, 'au')} a year or ${h.m(c.au.businessName.y3, 'au')} for three years with ASIC, ${h.m(c.ie.businessName.fee, 'ie')} once with the Irish CRO, and ${h.m(c.caon.businessName.fee, 'caon')} for ${c.caon.businessName.years} years in Ontario. A sole trader is personally liable for every debt of the business, which is the main reason people later form a company.`;
    },
    faqs: (h) => {
      const { c } = K(h);
      return [
        { q: 'How much does it cost to register as a sole trader in Australia?', a: `Nothing for the ABN, which is free from the Australian Business Register. If you trade under a name other than your own, the business name costs ${h.m(c.au.businessName.y1, 'au')} for one year or ${h.m(c.au.businessName.y3, 'au')} for three years with ASIC. Beware of websites that charge to file the free ABN application for you.` },
        { q: 'Do sole traders in New Zealand need to register?', a: 'No registration with the Companies Office is needed. You use your personal IRD number for tax, register for GST once turnover exceeds the threshold or if you choose to, and can get a free New Zealand Business Number to make dealing with suppliers and government easier.' },
        { q: 'Is a sole trader personally liable for business debts?', a: 'Yes, in all five countries. A sole trader and the business are the same person in law, so creditors of the business can claim against personal savings and property. A limited company separates the two, at the cost of yearly registry fees and filings.' },
      ];
    },
    body: (h) => {
      const { c, nm } = K(h);
      return `<h2>Sole trader registration, country by country</h2>
${h.table(['Country', 'Register as a sole trader', 'Business name, if used'], [
  ['Australia', 'ABN, free', `${h.m(c.au.businessName.y1, 'au')} for 1 year, ${h.m(c.au.businessName.y3, 'au')} for 3`],
  ['New Zealand', 'IRD number; NZBN free and optional', 'No register, no fee'],
  ['Ireland', 'Revenue registration, free', `${h.m(c.ie.businessName.fee, 'ie')} once`],
  ['Canada (Ontario)', 'Nothing under your own name', `${h.m(c.caon.businessName.fee, 'caon')} for ${c.caon.businessName.years} years`],
  ['United Kingdom', `HMRC Self Assessment above ${h.m(c.uk.soleThreshold, 'uk')} of trading income`, 'No register, no fee'],
], 'Registry and tax office fees for a sole trader', ['l', 'l', 'l'])}
<h2>Australia</h2>
<p>Apply for an ABN on the ${h.src('auAbn', 'Australian Business Register')}; it is free and usually issued straight away. You need it to invoice other businesses without them withholding tax. Register a business name with ASIC only if you trade under anything other than your own name. The ${h.src('auSole', 'business.gov.au sole trader page')} lists the other registrations, such as GST.</p>
<h2>New Zealand</h2>
<p>A sole trader uses their personal IRD number. The ${h.src('nzNzbn', 'NZBN register')} gives a free business number on which you can record a trading name, phone and address for customers.</p>
<h2>Ireland</h2>
<p>Register with ${h.src('ieRevenue', 'Revenue')} for income tax as a self-employed person, and for VAT if turnover reaches the threshold. A business name other than your own is registered with the CRO for ${h.m(c.ie.businessName.fee, 'ie')}.</p>
<h2>Canada</h2>
<p>A sole proprietor gets a business number from the Canada Revenue Agency when they need one, for example to register for GST/HST. In Ontario, a name other than your own legal name costs ${h.m(c.caon.businessName.fee, 'caon')}; over ten years, ${h.m(nm('caon', 10).amount, 'caon')}. See ${h.a('trade-name-registration', 'trade name registration')}.</p>
<h2>United Kingdom</h2>
<p>There is no registry for sole traders. The step is with HMRC, as set out on ${h.src('ukSole', 'GOV.UK')}, and a trading name needs no registration.</p>
<h2>When to move to a company</h2>
<p>The registry fees of a company are small; the change in liability, tax and paperwork is not. ${h.a('sole-trader-vs-limited-company', 'Sole trader or limited company')} puts the registry bills side by side for each country.</p>`;
    },
  },
});
