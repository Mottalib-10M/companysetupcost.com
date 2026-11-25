import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'australian-company-registration', group: 'register', order: 4, tool: 'cost', mini: 'bizname', miniHref: 'register-a-business-name',
  outil: { country: 'au', lockCountry: true, structure: 'company', years: 5 },
  related: ['register-a-business-name', 'sole-trader-registration', 'late-filing-penalties', 'close-a-business'],
  sources: ['asicFees', 'asicSteps', 'asicReview', 'asicDereg', 'auAbn'],
  en: {
    slug: 'australian-company-registration', nav: 'Australia', card: 'ASIC fee from 1 July 2026, the annual review, late fees and deregistration.',
    title: 'Company Registration Australia 2026: ASIC Fees from 1 July',
    description: 'Company registration in Australia, 2026: the ASIC fee from 1 July, name reservation, annual review, late fees and deregistration, totalled over the years.',
    h1: 'Company registration in Australia: ASIC fees from 1 July 2026',
    intro: 'Company registration in Australia: what ASIC charges to register a proprietary company, to keep it each year and to deregister it, indexed on 1 July.',
    resume: (h) => {
      const { au, c, pl } = K(h);
      return `Australian company registration is done with ASIC, the Australian Securities and Investments Commission. From ${h.date(c.au.feesFrom)}, registering a proprietary company limited by shares costs ${h.m(au.register.online, 'au')}, and ${h.m(au.registerNoShares, 'au')} for a company without share capital. Reserving the name beforehand is optional and costs ${h.m(au.nameReservation, 'au')}. Every year the company pays an annual review fee of ${h.m(au.annual.online, 'au')}, or ${h.m(au.annualSpecial, 'au')} for a special purpose company such as the trustee of a self-managed super fund. Paying late adds ${h.m(c.au.late.withinMonth, 'au')} within a month and ${h.m(c.au.late.afterMonth, 'au')} after that. Voluntary deregistration costs ${h.m(au.close.online, 'au')}. ASIC indexes these fees to inflation every 1 July, so pages written before July show lower amounts. Kept three years and deregistered, a company costs ${h.m(pl('au', 3).total, 'au')} in ASIC fees, of which the annual reviews are the largest part. A sole trader pays nothing for an ABN and only pays ASIC for a business name.`;
    },
    faqs: (h) => {
      const { au, c } = K(h);
      return [
        { q: 'How much does ASIC charge to register a company in 2026?', a: `${h.m(au.register.online, 'au')} for a proprietary company limited by shares, from ${h.date(c.au.feesFrom)}. The fee is indexed every 1 July. Reserving the name first costs ${h.m(au.nameReservation, 'au')} more, and is optional if you register straight away. The fee is paid when the application is lodged, and ASIC issues the Australian Company Number once it is accepted.` },
        { q: 'What is the ASIC annual review fee?', a: `${h.m(au.annual.online, 'au')} for a proprietary company and ${h.m(au.annualSpecial, 'au')} for a special purpose company, due within two months of the company's review date each year. The review date is usually the anniversary of registration. ASIC sends the company an annual statement and an invoice around that date.` },
        { q: 'Do I need an ABN before registering a company?', a: 'No. The company gets its own Australian Company Number from ASIC, and then applies for its ABN, which is free. Many people register the company and apply for the ABN, tax file number and GST in one go through the government’s business registration service.' },
      ];
    },
    body: (h) => {
      const { au, c, pl, nm } = K(h);
      return `<h2>Starting out in Australia?</h2>
<ol>
<li><strong>Get an ABN,</strong> free, from the ${h.src('auAbn', 'Australian Business Register')}.</li>
<li><strong>Register a business name</strong> only if you do not trade under your own name: ${h.m(c.au.businessName.y1, 'au')} for one year or ${h.m(c.au.businessName.y3, 'au')} for three.</li>
<li><strong>Form a company (Pty Ltd)</strong> when you need limited liability: ${h.m(au.register.online, 'au')} to register, then ${h.m(au.annual.online, 'au')} a year.</li>
</ol>
<p>A Pty Ltd, a proprietary company limited by shares, is the usual company type in Australia.</p>
<h2>ASIC fees from 1 July 2026</h2>
${h.table(['Item', 'ASIC fee'], [['Register a proprietary company limited by shares', h.m(au.register.online, 'au')], ['Register a company without share capital', h.m(au.registerNoShares, 'au')], ['Reserve a company name', h.m(au.nameReservation, 'au')], ['Annual review, proprietary company', h.m(au.annual.online, 'au')], ['Annual review, special purpose company', h.m(au.annualSpecial, 'au')], ['Late fee, up to one month', h.m(c.au.late.withinMonth, 'au')], ['Late fee, more than one month', h.m(c.au.late.afterMonth, 'au')], ['Voluntary deregistration', h.m(au.close.online, 'au')], ['Business name, 1 year', h.m(c.au.businessName.y1, 'au')], ['Business name, 3 years', h.m(c.au.businessName.y3, 'au')]], `${h.P.sources.asicFees.label.en}`, ['l', 'r'])}
<h2>Company registration in Australia, step by step</h2>
<ol>
<li><strong>Decide the structure</strong> and check the name is available; reserve it if you need time.</li>
<li><strong>Appoint at least one director who lives in Australia,</strong> and decide who holds the shares.</li>
<li><strong>Get consent</strong> from each director and secretary, and each director's director identification number.</li>
<li><strong>Register online</strong> with ASIC and pay ${h.m(au.register.online, 'au')}. ASIC issues the Australian Company Number, as set out in its ${h.src('asicSteps', 'steps to register a company')}.</li>
<li><strong>Apply for an ABN and tax registrations,</strong> free, then keep the company's details up to date within 28 days of any change.</li>
</ol>
<h2>The annual review is the biggest fee</h2>
<p>Over the years, the ${h.m(au.annual.online, 'au')} annual review outweighs the registration:</p>
${h.table(['Kept for', 'Registration', 'Annual reviews', 'Deregistration', 'Total'], [1, 3, 5, 10].map((y) => { const p = pl('au', y); return [`${y} ${y === 1 ? 'year' : 'years'}`, h.m(p.start, 'au'), h.m(p.yearlyTotal, 'au'), h.m(p.end, 'au'), h.m(p.total, 'au')]; }), 'ASIC fees for a proprietary company', ['l', 'r', 'r', 'r', 'r'])}
<p>Within two months of the review date, the directors also pass a solvency resolution, or tell ASIC the company cannot pay its debts. The ${h.src('asicReview', 'ASIC annual review page')} sets out both.</p>
<h2>Sole trader instead</h2>
<p>A sole trader in Australia needs only a free ABN from the ${h.src('auAbn', 'Australian Business Register')}, and a business name if trading under anything other than their own name: ${h.m(nm('au', 1).amount, 'au')} for one year, ${h.m(nm('au', 3).amount, 'au')} for three. See ${h.a('sole-trader-registration', 'sole trader registration')}.</p>`;
    },
  },
});
