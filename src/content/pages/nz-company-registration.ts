import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'nz-company-registration', group: 'register', order: 5, tool: 'cost', mini: 'sole_vs_co', miniHref: 'sole-trader-vs-limited-company',
  outil: { country: 'nz', lockCountry: true, structure: 'company', years: 5 },
  related: ['register-company-name', 'sole-trader-registration', 'close-a-business', 'australian-company-registration'],
  sources: ['nzFees', 'nzReview', 'nzRemoval', 'nzNzbn'],
  en: {
    slug: 'nz-company-registration', nav: 'New Zealand', card: 'Companies Office fees: name, incorporation, annual return, removal.',
    title: 'Company Registration NZ 2026: Companies Office Fees, GST In',
    description: 'Company registration in New Zealand, 2026: fees to reserve a name, incorporate and file the annual return, GST included, free removal and the fee review.',
    h1: 'Company registration in NZ (New Zealand): the Companies Office fees',
    intro: 'Company registration in NZ: what the New Zealand Companies Office charges to reserve a name, incorporate a company, file each annual return and remove it.',
    resume: (h) => {
      const { nz, c, pl } = K(h);
      return `Registering a company in New Zealand is done online with the Companies Office in two steps. First you reserve the name, for ${h.m(nz.nameReservation, 'nz', 2)}; the reservation lasts 20 working days. Then you incorporate the company for ${h.m(nz.register.online, 'nz', 2)}. Both fees include GST and have applied since ${h.date(c.nz.feesFrom)}. Each year after that, the company files an annual return for ${h.m(nz.annual.online, 'nz', 2)}, except in the calendar year it was incorporated. Removing a company that has stopped trading costs nothing, but needs a letter from Inland Revenue and a shareholders' resolution; restoring a removed company costs ${h.m(nz.restore, 'nz', 2)}. Kept three years and removed, a company costs ${h.m(pl('nz', 3).total, 'nz', 2)} in registry fees. The Companies Office has consulted on new fees; none had been adopted on ${h.date(h.P.retrieved_at)}. A sole trader needs no registration at all and can get a New Zealand Business Number for free.`;
    },
    faqs: (h) => {
      const { nz } = K(h);
      return [
        { q: 'How much does it cost to register a company in New Zealand?', a: `${h.m(nz.nameReservation, 'nz', 2)} to reserve the name and ${h.m(nz.register.online, 'nz', 2)} to incorporate, both GST included, so ${h.m(nz.nameReservation + nz.register.online, 'nz', 2)} in total at the Companies Office. Tax registrations with Inland Revenue are free. The whole application is made online, and the GST and IRD registrations can be requested in the same form.` },
        { q: 'Does a New Zealand company need a director who lives in New Zealand?', a: 'Yes. At least one director must live in New Zealand, or live in Australia and be a director of a company registered there. Every director must consent in writing and every shareholder must agree to take their shares. The Companies Office checks these consents before it registers the company.' },
        { q: 'When is the first annual return due in New Zealand?', a: `Not in the calendar year the company is incorporated. From the next year, the return is filed in the month the Companies Office allocated to the company, with the ${h.m(nz.annual.online, 'nz', 2)} fee. A company that does not file can be removed from the register.` },
      ];
    },
    body: (h) => {
      const { nz, c, pl } = K(h);
      return `<h2>The Companies Office fees</h2>
${h.table(['Item', 'Fee, GST included'], [['Reserve a company name', h.m(nz.nameReservation, 'nz', 2)], ['Incorporate a company', h.m(nz.register.online, 'nz', 2)], ['Annual return, each year', h.m(nz.annual.online, 'nz', 2)], ['Remove a company from the register', 'No fee'], ['Restore a company', h.m(nz.restore, 'nz', 2)], ['New Zealand Business Number for a sole trader', 'No fee']], `${h.P.sources.nzFees.label.en}`, ['l', 'r'])}
<h2>Company registration in NZ, step by step</h2>
<ol>
<li><strong>Create a RealMe login</strong> and an account with the Companies Office.</li>
<li><strong>Reserve the name</strong> for ${h.m(nz.nameReservation, 'nz', 2)}. Once approved, you have 20 working days to incorporate.</li>
<li><strong>Enter directors, shareholders and addresses,</strong> including the registered office and the address for service, both in New Zealand.</li>
<li><strong>Collect consents</strong> from every director and shareholder, then pay ${h.m(nz.register.online, 'nz', 2)}. You can register for GST and an IRD number in the same application.</li>
</ol>
<h2>Over the years</h2>
${h.table(['Kept for', 'Name and incorporation', 'Annual returns', 'Removal', 'Total'], [1, 3, 5, 10].map((y) => { const p = h.M.plan({ country: 'nz', structure: 'company', years: y, method: 'online', close: true, reserveName: true }); return [`${y} ${y === 1 ? 'year' : 'years'}`, h.m(p.start, 'nz', 2), h.m(p.yearlyTotal, 'nz', 2), 'No fee', h.m(p.total, 'nz', 2)]; }), 'Companies Office fees, GST included, one annual return counted per year kept', ['l', 'r', 'r', 'r', 'r'])}
<p>Because no return is due in the calendar year of incorporation, a company registered early in the year saves almost a full year of returns compared with the table, which counts one per year as an upper bound. Without the name reservation, three years cost ${h.m(pl('nz', 3).total, 'nz', 2)}.</p>
<h2>The pending fee review</h2>
<p>The Companies Office consulted in 2025 on changing its fees and levies, as explained in its ${h.src('nzReview', 'review page')}. The schedule above stays in force until a new one is adopted; this page will change on the day it is.</p>
<h2>Removal instead of liquidation</h2>
<p>A company that has stopped trading and owes nothing can be removed for free, as set out on the ${h.src('nzRemoval', 'Companies Office removal page')}: a letter from Inland Revenue stating it does not object, dated within six months, and a special resolution of shareholders. The Companies Office publishes a notice; anyone can object within 20 working days.</p>`;
    },
  },
});
