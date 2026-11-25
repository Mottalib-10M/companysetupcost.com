import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'how-to-start-a-business', group: 'names', order: 5, tool: 'cost', mini: 'sole_vs_co', miniHref: 'sole-trader-vs-limited-company',
  outil: { country: 'uk', structure: 'sole', years: 1 },
  related: ['sole-trader-registration', 'sole-trader-vs-limited-company', 'register-company-name', 'close-a-business'],
  sources: ['chFormation', 'ukSole', 'auSole', 'auAbn', 'ieRevenue', 'isedIncorp', 'nzNzbn'],
  en: {
    slug: 'how-to-start-a-business', nav: 'How to start a business', card: 'The order of the official steps, and the only fees the state charges.',
    title: 'Start a Business in 2026: Official Steps and Registry Fees',
    description: 'Start a business in 2026: the official steps in order, from structure and name to tax and yearly filings, with every official registry fee in five countries.',
    h1: 'How to start a business: the official steps and the only fees you must pay',
    intro: 'The state charges little to start a business. Here are the steps in the order that avoids paying twice, and the calculator for the fees.',
    resume: (h) => {
      const { uk, ie, au, nz, fed } = K(h);
      return `Starting a business takes five official steps in the United Kingdom, Ireland, Canada, Australia and New Zealand: choose a structure, check the name, register, register for tax, and keep up the yearly filings. Only two of them can cost money at a registry. Registering as a sole trader is free everywhere; a business name costs money in Australia, Ireland and Ontario. Registering a company costs ${h.m(uk.register.online, 'uk')} in the United Kingdom, ${h.m(ie.register.online, 'ie')} in Ireland, ${h.m(fed.register.online, 'cafed')} federally in Canada, ${h.m(au.register.online, 'au')} in Australia and ${h.m(nz.register.online, 'nz', 2)} in New Zealand, and then a yearly fee. Registering for tax, including VAT, GST or a business number, is free in all five countries. Licences for regulated trades, such as food, alcohol, childcare or building work, come from local or sector authorities and have their own fees, which this site does not cover. Anyone asking for money to file a free registration is selling a service, not a requirement. The steps below are in the order that avoids paying twice, starting with the structure, which decides everything else.`;
    },
    faqs: (h) => {
      const { uk } = K(h);
      return [
        { q: 'What is the cheapest way to start a business?', a: 'As a sole trader under your own name: no registry fee in any of the five countries, only a free registration with the tax office. The cost is personal liability for the business’s debts, which is why many people form a company once the business grows.' },
        { q: 'In what order should I register a new business?', a: 'Choose the structure, check the name on the company, business name and trade mark registers, register the company or business name, then register for tax. Doing it in that order avoids paying for a name you cannot use, or registering for tax under the wrong structure.' },
        { q: 'Do I need a lawyer or accountant to start a business?', a: `No: every registration can be done online by the owner. In the United Kingdom, a company costs ${h.m(uk.register.online, 'uk')} filed directly with Companies House. Advice is worth paying for on the structure, shareholder agreements and tax, not for filing forms. Every registry also runs a helpline for questions on its own forms.` },
      ];
    },
    body: (h) => {
      const { uk, ie, au, nz, fed, on } = K(h);
      return `<h2>1. Start a business with the right structure</h2>
<p>Sole trader, partnership or limited company. A sole trader starts for free and is personally liable; a company costs a registration fee and a yearly fee, and limits liability. ${h.a('sole-trader-vs-limited-company', 'The comparison page')} puts the registry bills side by side.</p>
<h2>2. Check the name</h2>
<p>Search the company register, the business name register where one exists, and the trade mark register. A name already taken by a trade mark owner can force a change after you have paid for signs and a website. ${h.a('register-company-name', 'Registering a company name')} explains each registry's checks and reservation fees.</p>
<h2>3. Register</h2>
${h.table(['Country', 'Company', 'Business name', 'Sole trader'], [
  ['United Kingdom', h.m(uk.register.online, 'uk'), 'No register', 'No fee'],
  ['Ireland', h.m(ie.register.online, 'ie'), h.m(h.P.countries.ie.businessName!.fee, 'ie'), 'No fee'],
  ['Canada (federal)', h.m(fed.register.online, 'cafed'), 'In the province', 'No fee'],
  ['Canada (Ontario)', h.m(on.register.online, 'caon'), h.m(h.P.countries.caon.businessName!.fee, 'caon'), 'No fee'],
  ['Australia', h.m(au.register.online, 'au'), h.m((h.P.countries.au.businessName as any).y1, 'au'), 'No fee (ABN)'],
  ['New Zealand', h.m(nz.register.online, 'nz', 2), 'No register', 'No fee'],
], 'Registration fees, online', ['l', 'r', 'r', 'r'])}
<h2>4. Register for tax</h2>
<p>Free everywhere. A company is usually registered for company tax when it is incorporated or soon after; a sole trader registers with the tax office as self-employed. Sales tax (VAT in the United Kingdom and Ireland, GST in Australia and New Zealand, GST/HST in Canada) is required above a turnover threshold and can be chosen below it. Hiring staff means registering as an employer.</p>
<h2>5. Keep up the yearly filings</h2>
<p>A company files a yearly return with the registry and, in most countries, accounts. Late filings cost more than anything else on this page: ${h.a('late-filing-penalties', 'see the penalties')}. A sole trader files a personal tax return and renews any business name.</p>
<h2>What this site does not cover</h2>
<p>Licences and permits for regulated activities, local council fees, insurance and professional fees vary by trade and place. The official starting points are ${h.src('chFormation', 'GOV.UK')}, ${h.src('auSole', 'business.gov.au')}, ${h.src('ieRevenue', 'Revenue in Ireland')}, ${h.src('isedIncorp', 'Corporations Canada')} and the ${h.src('nzNzbn', 'NZBN')} service.</p>`;
    },
  },
});
