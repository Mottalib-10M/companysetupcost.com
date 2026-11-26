import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'irish-company-registration', group: 'register', order: 2, tool: 'cost', mini: 'late_ie', miniHref: 'late-filing-penalties',
  outil: { country: 'ie', structure: 'company', years: 5 },
  related: ['register-a-business-name', 'late-filing-penalties', 'close-a-business', 'sole-trader-vs-limited-company'],
  sources: ['croFees', 'ieBusinessName', 'ieRevenue'],
  en: {
    slug: 'irish-company-registration', nav: 'Ireland', card: 'CRO fee, the annual return, late fees and the business name register.',
    title: 'Company Registration Ireland 2026: CRO Fee, Annual Return',
    description: 'Company registration in Ireland, 2026: the CRO fee to register online, the yearly annual return, the daily late fee and its ceiling, strike-off and names.',
    h1: 'Company registration in Ireland: the CRO fee and what follows each year',
    intro: 'Company registration in Ireland: what the Companies Registration Office charges to register a company in Ireland, to keep it each year and to close it.',
    resume: (h) => {
      const { ie, c, pl } = K(h);
      return `Irish company registration goes through the Companies Registration Office (CRO) in Dublin. Registering a private company limited by shares online costs ${h.m(ie.register.online, 'ie')}, the lowest registration fee among the five countries this site covers. The company then files an annual return (form B1) every year, for ${h.m(ie.annual.online, 'ie')}, with its financial statements attached unless it is exempt. The first annual return is due six months after registration. A late return costs ${h.m(c.ie.late.initial, 'ie')} plus ${h.m(c.ie.late.perDay, 'ie')} for each day late (${h.m(h.M.latePenalty('ie', 1).amount, 'ie')} after one day), up to ${h.m(c.ie.late.max, 'ie')}. Closing a company that has stopped trading and owes nothing costs ${h.m(ie.close.online, 'ie')} by voluntary strike-off (form H15); restoring a company costs ${h.m(ie.restore, 'ie')}. A sole trader who trades under a name other than their own registers it with the CRO for ${h.m(c.ie.businessName.fee, 'ie')}. Kept three years and closed, a company costs ${h.m(pl('ie', 3).total, 'ie')} in CRO fees. The CRO's own website refuses automated reading, so this page cites an archived copy of its fee page, dated.`;
    },
    faqs: (h) => {
      const { ie, c } = K(h);
      return [
        { q: 'How much does it cost to register a company in Ireland?', a: `The CRO charges ${h.m(ie.register.online, 'ie')} to register a company, filed online. Formation agents often quote several hundred euros: the difference is their service, a registered office or company secretary, not a higher state fee. The fee is the same whether you file the A1 form yourself or an agent files it for you.` },
        { q: 'Does an Irish company need a director who lives in the EEA?', a: 'Yes, at least one director must be resident in the European Economic Area, unless the company holds a bond against fines for breaking company law, or shows a real and continuous economic link with the State. A private company limited by shares also needs a company secretary, who can be one of the directors when there are two.' },
        { q: 'What is the CRO late filing fee on an annual return?', a: `${h.m(c.ie.late.initial, 'ie')} plus ${h.m(c.ie.late.perDay, 'ie')} for each day late (${h.m(h.M.latePenalty('ie', 1).amount, 'ie')} after one day), capped at ${h.m(c.ie.late.max, 'ie')} per return. A company that files late also loses its audit exemption for that year and the next, which can cost more than the fee. Filing the return on time each year avoids both.` },
      ];
    },
    body: (h) => {
      const { ie, c, pl } = K(h);
      return `<h2>The CRO fees that matter</h2>
${h.table(['Filing', 'CRO fee'], [['Register a company (form A1, online)', h.m(ie.register.online, 'ie')], ['Annual return (form B1)', h.m(ie.annual.online, 'ie')], ['Late annual return, fixed part', h.m(c.ie.late.initial, 'ie')], ['Late annual return, plus each day late', h.m(c.ie.late.perDay, 'ie')], ['Late annual return, ceiling', h.m(c.ie.late.max, 'ie')], ['Register a charge', h.m(ie.charge.online, 'ie')], ['Voluntary strike-off (form H15)', h.m(ie.close.online, 'ie')], ['Restoration', h.m(ie.restore, 'ie')], ['Business name', h.m(c.ie.businessName.fee, 'ie')]], `${h.P.sources.croFees.label.en}`, ['l', 'r'])}
<h2>Company registration in Ireland, step by step</h2>
<ol>
<li><strong>Check the name</strong> on the CRO register; a name too like an existing one is refused.</li>
<li><strong>Choose the company type.</strong> Most small businesses use a private company limited by shares (LTD), which can have a single director, as long as a separate company secretary is appointed.</li>
<li><strong>Appoint directors and a secretary,</strong> with at least one director resident in the European Economic Area or a bond in place (a guarantee, usually bought from an insurer, that covers fines for breaking company law).</li>
<li><strong>File form A1 online</strong> with the constitution, and pay ${h.m(ie.register.online, 'ie')}.</li>
<li><strong>Register with Revenue</strong> for corporation tax and, if needed, VAT and payroll, as set out by ${h.src('ieRevenue', 'Revenue')}. This step is free.</li>
</ol>
<h2>The yearly cycle</h2>
<p>Every company has an annual return date. The first falls six months after registration; after that, once a year. The return is filed within 56 days of that date with ${h.m(ie.annual.online, 'ie')}. Late, the daily fee runs until the ceiling:</p>
${h.table(['Days late', 'Late fee', 'Total with the return'], [1, 30, 100, 360].map((d) => { const l = h.M.latePenalty('ie', d).amount; return [String(d), h.m(l, 'ie'), h.m(l + ie.annual.online, 'ie')]; }), 'CRO annual return filed late', ['l', 'r', 'r'])}
<p>Over the years, the CRO fees stay low for a company that files on time: ${h.m(pl('ie', 5, false).total, 'ie')} over five years, registration included, or ${h.m(pl('ie', 5, true).total, 'ie')} if you also close it at the end.</p>
<h2>Sole trader with a business name</h2>
<p>A sole trader in Ireland registers with Revenue, at no cost. Trading under any name other than their own full name means registering that business name with the CRO for ${h.m(c.ie.businessName.fee, 'ie')}, as set out on ${h.src('ieBusinessName', 'gov.ie')}. The registration does not protect the name as a trade mark. More on ${h.a('register-a-business-name', 'registering a business name')}.</p>`;
    },
  },
});
