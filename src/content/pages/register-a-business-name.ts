import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'register-a-business-name', group: 'names', order: 2, tool: 'cost',
  outil: { country: 'au', structure: 'soleName', lockStructure: true, years: 5 },
  related: ['trade-name-registration', 'register-company-name', 'sole-trader-registration', 'australian-company-registration'],
  sources: ['asicBusinessName', 'asicFees', 'ieBusinessName', 'onFees', 'ukSole'],
  en: {
    slug: 'register-a-business-name', nav: 'Register a business name', card: 'ASIC, CRO and Ontario fees for a business name, and where none is needed.',
    title: 'Register a Business Name 2026: ASIC, CRO and Ontario Fees',
    description: 'Register a business name in 2026: ASIC 1-year and 3-year fees, the Irish CRO fee, Ontario\'s 5-year registration, and why the UK and NZ have no register.',
    h1: 'Register a business name: the fee in each country, and where none exists',
    intro: 'A business name is the name you trade under when it is not your own. Pick the country and how long you will use it: you see the cheapest way to pay.',
    resume: (h) => {
      const { c, nm } = K(h);
      return `You register a business name when you trade under a name that is not your own legal name, or, for a company, not its registered name. Three of the five countries keep a business name register. In Australia, ASIC charges ${h.m(c.au.businessName.y1, 'au')} for one year or ${h.m(c.au.businessName.y3, 'au')} for three years, from ${h.date(c.au.feesFrom)}; over three years the three-year option saves ${h.m(nm('au', 1).amount * 3 - c.au.businessName.y3, 'au')}. In Ireland, the Companies Registration Office charges ${h.m(c.ie.businessName.fee, 'ie')} once, with no renewal. In Ontario, the Ontario Business Registry charges ${h.m(c.caon.businessName.fee, 'caon')} for ${c.caon.businessName.years} years, then the same again to renew. The United Kingdom and New Zealand have no business name register: a sole trader there can trade under a name for free, as long as it does not copy a company or a trade mark and the owner's name appears on invoices where the law requires it. A registered business name is not a trade mark and gives no exclusive right to the name. For that, a trade mark application is a separate step with its own fees.`;
    },
    faqs: (h) => {
      const { c } = K(h);
      return [
        { q: 'How much does it cost to register a business name with ASIC?', a: `${h.m(c.au.businessName.y1, 'au')} for one year or ${h.m(c.au.businessName.y3, 'au')} for three years, from ${h.date(c.au.feesFrom)}. You need an ABN first. The three-year option is cheaper as soon as you expect to keep the name for more than two years. Renewal reminders are sent by ASIC before the period ends, and the name lapses if the fee is not paid.` },
        { q: 'Do I need to register a business name in the UK?', a: 'No, there is no business name register in the United Kingdom. A sole trader can trade under any name that does not include Limited or Ltd, does not copy an existing trade mark and does not use sensitive words without permission. The owner’s name and address must appear on invoices and letters.' },
        { q: 'Does registering a business name protect it?', a: 'No. A business name registration only records who trades under that name. It does not stop someone else using a similar name, and does not give the right to use a name that infringes a trade mark. Protection comes from a registered trade mark, which is a separate application.' },
      ];
    },
    body: (h) => {
      const { c, nm } = K(h);
      return `<h2>Register a business name: the fees side by side</h2>
${h.table(['Country', 'Where', 'Fee', 'For how long', 'Over 5 years'], [
  ['Australia', 'ASIC', `${h.m(c.au.businessName.y1, 'au')} or ${h.m(c.au.businessName.y3, 'au')}`, '1 or 3 years', h.m(nm('au', 5).amount, 'au')],
  ['Ireland', 'CRO', h.m(c.ie.businessName.fee, 'ie'), 'No renewal', h.m(nm('ie', 5).amount, 'ie')],
  ['Ontario', 'Ontario Business Registry', h.m(c.caon.businessName.fee, 'caon'), `${c.caon.businessName.years} years`, h.m(nm('caon', 5).amount, 'caon')],
  ['United Kingdom', 'No register', 'No fee', '–', 'No fee'],
  ['New Zealand', 'No register', 'No fee', '–', 'No fee'],
], 'Cheapest combination of periods for the years kept', ['l', 'l', 'r', 'l', 'r'])}
<h2>Australia: one year or three?</h2>
<p>ASIC sells a business name for one or three years. Over three years, three single years cost ${h.m(c.au.businessName.y1 * 3, 'au')} against ${h.m(c.au.businessName.y3, 'au')} for one three-year period. The calculator above picks the cheapest combination for the years you choose:</p>
${h.table(['Years', 'Cheapest cost', 'Per year'], [1, 2, 3, 4, 5, 6].map((y) => { const b = nm('au', y); return [String(y), h.m(b.amount, 'au'), h.m(b.amount / y, 'au')]; }), 'ASIC business name fees', ['l', 'r', 'r'])}
<p>You need an ABN before applying, and the name must not be identical to one already registered. The ${h.src('asicBusinessName', 'ASIC guide')} sets out the application.</p>
<h2>Ireland: once, then keep it up to date</h2>
<p>A business name in Ireland is registered with the CRO for ${h.m(c.ie.businessName.fee, 'ie')} within one month of starting to trade under it. There is no renewal fee, but changes in the owner's details must be notified. The ${h.src('ieBusinessName', 'gov.ie page')} explains the forms.</p>
<h2>Ontario: five years at a time</h2>
<p>In Ontario the registration costs ${h.m(c.caon.businessName.fee, 'caon')} and lasts ${c.caon.businessName.years} years; renewal costs the same, and changing or cancelling it is free. ${h.a('trade-name-registration', 'Trade name registration')} covers the Ontario rules for corporations as well.</p>
<h2>No register: the United Kingdom and New Zealand</h2>
<p>A UK sole trader chooses a trading name freely, subject to the rules set out on ${h.src('ukSole', 'GOV.UK')}. A New Zealand sole trader can record a trading name with a free New Zealand Business Number. In both cases, checking the trade mark register before printing anything is the step that prevents the costly mistake.</p>`;
    },
  },
});
