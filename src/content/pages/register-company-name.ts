import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'register-company-name', group: 'register', order: 6, tool: 'cost', mini: 'bizname', miniHref: 'register-a-business-name',
  outil: { country: 'nz', structure: 'company', lockStructure: true, years: 5 },
  related: ['register-a-business-name', 'trade-name-registration', 'register-a-limited-company', 'nz-company-registration'],
  sources: ['chName', 'asicSteps', 'nzFees', 'isedFees', 'asicFees'],
  en: {
    slug: 'register-company-name', nav: 'Reserve a company name', card: 'Reserve, search or report: what securing a company name costs in each registry.',
    title: 'Register a Company Name 2026: Reservation Fees by Country',
    description: 'Register a company name in 2026: the name checks, reservation fees in Australia and New Zealand, the Canadian name report, and the free UK and Irish rules.',
    h1: 'Register a company name: reserve it, check it, and what it costs',
    intro: 'A company name is secured when the company is registered. Some registries let you reserve it first, for a fee. Open the optional details in the calculator to add it.',
    resume: (h) => {
      const { au, nz, fed, uk, ie } = K(h);
      return `A company name is registered at the same time as the company: the name becomes the company's legal name on the day the registry accepts the application. Before that, each registry checks that the name is not the same as, or too like, an existing one, and refuses words that need permission. Three registries sell a step before registration. New Zealand requires a name reservation, ${h.m(nz.nameReservation, 'nz', 2)}, before incorporating, valid 20 working days. Australia offers an optional reservation for ${h.m(au.nameReservation, 'au')}, valid two months. In Canada, a federal company with a name needs a NUANS name search report, ${h.m(fed.nameReport, 'cafed')} when ordered through Corporations Canada. The United Kingdom and Ireland have no paid reservation: you search the register for free and the name is checked when you apply, for ${h.m(uk.register.online, 'uk')} at Companies House and ${h.m(ie.register.online, 'ie')} at the CRO. A company name is not a trade mark; a business that wants exclusive use of the name registers a trade mark separately.`;
    },
    faqs: (h) => {
      const { au } = K(h);
      return [
        { q: 'Can I reserve a company name in the UK?', a: 'No, Companies House offers no reservation. You check the register and the GOV.UK naming rules, then apply; the name is secured when the company is registered. Some people register a company early, without trading, to hold a name, which means paying the yearly confirmation statement from then on.' },
        { q: 'How long does an ASIC name reservation last?', a: `Two months from the day it is reserved, for ${h.m(au.nameReservation, 'au')}, and it can be extended for another two months for a further fee. It is optional: you can register the company directly under an available name without reserving it first.` },
        { q: 'Is my company name protected once registered?', a: 'It stops another company registering the same or a too-similar name with the same registry. It does not protect the name in other countries or against unincorporated businesses, and it does not prevent a trade mark owner from objecting. A trade mark is the step that gives exclusive rights.' },
      ];
    },
    body: (h) => {
      const { au, nz, fed, uk, ie } = K(h);
      return `<h2>Name fees by registry</h2>
${h.table(['Registry', 'Before registering', 'Fee', 'Then register for'], [
  ['Companies House (UK)', 'Free search, no reservation', 'No fee', h.m(uk.register.online, 'uk')],
  ['CRO (Ireland)', 'Free search, no reservation', 'No fee', h.m(ie.register.online, 'ie')],
  ['Corporations Canada', 'NUANS name search report', h.m(fed.nameReport, 'cafed'), h.m(fed.register.online, 'cafed')],
  ['ASIC (Australia)', 'Optional reservation, 2 months', h.m(au.nameReservation, 'au'), h.m(au.register.online, 'au')],
  ['NZ Companies Office', 'Required reservation, 20 working days', h.m(nz.nameReservation, 'nz', 2), h.m(nz.register.online, 'nz', 2)],
], 'Online fees', ['l', 'l', 'r', 'r'])}
<h2>What registries refuse</h2>
<ul>
<li><strong>A name that is the same as an existing one,</strong> ignoring punctuation, plurals and words like Limited, Company or Group.</li>
<li><strong>A name too like an existing one,</strong> where the only difference is a small word or a number. In the United Kingdom another company can object within 12 months.</li>
<li><strong>Sensitive words</strong> without permission: Bank, Royal, Trust, Chartered, University and others, listed in the ${h.src('chName', 'GOV.UK naming rules')} and their equivalents elsewhere.</li>
<li><strong>Offensive names,</strong> and names suggesting a link with the government.</li>
</ul>
<h2>Numbered companies</h2>
<p>In Canada and Australia a company can be registered under its number alone: 1234567 Canada Inc., or its Australian Company Number followed by Pty Ltd. No name check, no report, and the company can trade under a registered business name instead. See ${h.a('trade-name-registration', 'trade name registration')}.</p>
<h2>Before you print anything</h2>
<p>Check three registers: the company register of the country, its business name register where one exists, and the national trade mark register. A name that passes the first two can still infringe a trade mark, and changing a name later costs a new filing, ${h.m(uk.changeName.online, 'uk')} at Companies House, plus everything printed under the old one.</p>`;
    },
  },
});
