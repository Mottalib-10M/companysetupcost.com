import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'register-a-limited-company', group: 'register', order: 1, tool: 'cost', mini: 'late', miniHref: 'late-filing-penalties',
  outil: { country: 'uk', structure: 'company', years: 5 },
  related: ['companies-house-fees', 'strike-off-a-company', 'sole-trader-vs-limited-company', 'register-company-name'],
  sources: ['chFees', 'chRegister', 'chFormation', 'chName', 'chConfirmation', 'chNews'],
  en: {
    slug: 'register-a-limited-company', nav: 'UK limited company', card: 'Companies House fee, identity checks and the yearly statement, step by step.',
    title: 'Register a Limited Company in the UK: £100 Fee, 2026 Steps',
    description: 'Register a limited company in the UK: the Companies House fee from February 2026, the five steps online, identity checks and what you pay every year after.',
    h1: 'Register a limited company in the UK: fee, steps, yearly cost',
    intro: 'Register a limited company in the UK: how to set it up with Companies House, and what it costs each year.',
    resume: (h) => {
      const { uk, c, pl } = K(h);
      return `To register a limited company in the United Kingdom you file an application with Companies House and pay ${h.m(uk.register.online, 'uk')} online, ${h.m(uk.register.paper, 'uk')} on paper, or ${h.m(uk.sameDay, 'uk')} for same-day registration through software. These fees apply since ${h.date(c.uk.feesFrom)}; before that the online fee was ${h.m(c.uk.previous.register, 'uk')}. You need a company name that is not already taken, at least one director, at least one shareholder, a registered office address in the part of the United Kingdom where the company is registered, and the details of anyone with significant control, meaning more than 25 percent of the shares or votes. Each director and person with significant control verifies their identity with Companies House. The company is usually registered within 24 hours. After that it pays ${h.m(uk.annual.online, 'uk')} a year for the confirmation statement and files accounts every year. Kept three years and struck off at the end, it costs ${h.m(pl('uk', 3).total, 'uk')} in registry fees.`;
    },
    faqs: (h) => {
      const { uk, c } = K(h);
      return [
        { q: 'How much does Companies House charge to register a limited company?', a: `${h.m(uk.register.online, 'uk')} online, ${h.m(uk.register.paper, 'uk')} with the paper form IN01, and ${h.m(uk.sameDay, 'uk')} for same-day registration filed through software. The fees have applied since ${h.date(c.uk.feesFrom)}. Nothing else is due to Companies House on the day you register. Formation agents charge their own fee on top of these amounts.` },
        { q: 'How long does it take to set up a limited company?', a: 'An online application is usually registered within 24 hours, once every director and person with significant control has verified their identity. Paper applications take longer. Same-day registration is available through filing software for a higher fee, if the application arrives early enough in the day.' },
        { q: 'Can I register a limited company myself without an agent?', a: `Yes. The Companies House online service lets anyone register a company directly for ${h.m(uk.register.online, 'uk')}. An agent charges its own fee on top for the same filing, sometimes with extras such as a registered office address or a business bank account.` },
        { q: 'What does a limited company cost every year after registration?', a: `The confirmation statement costs ${h.m(uk.annual.online, 'uk')} online and is due at least once every 12 months. Annual accounts cost nothing to file, but filing them late costs from ${h.m(c.uk.late.bands[0].fee, 'uk')} to ${h.m(c.uk.late.bands[3].fee, 'uk')}. Corporation tax and an accountant are separate costs. Neither is paid to Companies House.` },
      ];
    },
    body: (h) => {
      const { uk, c, pl } = K(h);
      return `<h2>The five steps to set up a limited company</h2>
<ol>
<li><strong>Choose a name.</strong> It must not be the same as, or too like, a name already on the register, and must end in Limited or Ltd. Some words, such as Bank or Royal, need permission. Search the register first; the ${h.src('chName', 'GOV.UK rules on company names')} list what is refused.</li>
<li><strong>Choose a registered office address.</strong> An address in England and Wales, Scotland or Northern Ireland, matching where the company is registered. It is public, and official letters go there.</li>
<li><strong>Appoint at least one director and one shareholder.</strong> They can be the same person. A director must be at least 16.</li>
<li><strong>Verify identities.</strong> Each director and each person with significant control (anyone who owns or controls more than a quarter of the company) verifies their identity with Companies House and receives a personal code to give in the application.</li>
<li><strong>Apply and pay.</strong> Online through the ${h.src('chRegister', 'Companies House service')} for ${h.m(uk.register.online, 'uk')}, with the articles of association (the company's rulebook: the free standard version is accepted as it is) and the shares each shareholder takes.</li>
</ol>
<p>The registration also sets up the company for Corporation Tax: HMRC sends the company's Unique Taxpayer Reference (your company's tax number) by post. Registering for VAT or as an employer is a separate step.</p>
<h2>What it costs over the years</h2>
<p>The registration fee is paid once. The confirmation statement, which confirms the company's details are up to date, is due at least once a year and costs ${h.m(uk.annual.online, 'uk')} online or ${h.m(uk.annual.paper, 'uk')} on paper. Annual accounts must be filed too; filing them is free, but late accounts cost the company a penalty set by how late they are.</p>
${h.table(['Kept for', 'Registered online', 'Confirmation statements', 'Struck off at the end', 'Total'], [1, 3, 5, 10].map((y) => { const p = pl('uk', y); return [`${y} ${y === 1 ? 'year' : 'years'}`, h.m(p.start, 'uk'), h.m(p.yearlyTotal, 'uk'), h.m(p.end, 'uk'), h.m(p.total, 'uk')]; }), 'Companies House fees for a private limited company, online', ['l', 'r', 'r', 'r', 'r'])}
<p>These are the only fees Companies House charges for a company that files on time. Changing the company name costs ${h.m(uk.changeName.online, 'uk')} online; registering a charge, such as a bank's security over company assets, ${h.m(uk.charge.online, 'uk')}.</p>
<h2>Sole trader or limited company first?</h2>
<p>Many people start as a sole trader and form a company later. A sole trader pays nothing to register, but is personally liable for the business's debts; a company limits that liability and is taxed separately. The ${h.a('sole-trader-vs-limited-company', 'comparison page')} sets out the registry costs on both sides.</p>
<h2>What changed in 2026</h2>
<p>Companies House raised its fees on ${h.date(c.uk.feesFrom)}, as announced in its ${h.src('chNews', 'news release')}: the online registration fee went from ${h.m(c.uk.previous.register, 'uk')} to ${h.m(uk.register.online, 'uk')}. Pages that still show the old fee were written before that date. No change for 2027 had been announced on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
