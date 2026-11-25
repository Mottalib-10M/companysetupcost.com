import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'canadian-company-registration', group: 'register', order: 3, tool: 'cost', mini: 'co_caon', miniHref: 'trade-name-registration',
  outil: { country: 'cafed', structure: 'company', years: 5 },
  related: ['trade-name-registration', 'register-company-name', 'close-a-business', 'sole-trader-registration'],
  sources: ['isedFees', 'isedIncorp', 'onFees'],
  en: {
    slug: 'canadian-company-registration', nav: 'Canada (federal, Ontario)', card: 'Federal or Ontario incorporation: the fees, the name report, the annual return.',
    title: 'Company Registration Canada 2026: Federal vs Ontario Fees',
    description: 'Company registration in Canada, 2026: Corporations Canada and Ontario fees to incorporate, the name report, the annual return and dissolution, compared.',
    h1: 'Company registration in Canada: federal or Ontario, what each costs',
    intro: 'Company registration in Canada: incorporate federally with Corporations Canada or provincially in Ontario: the fees at each step, and the total over the years you choose.',
    resume: (h) => {
      const { fed, on, pl } = K(h);
      return `A Canadian company is incorporated either federally, with Corporations Canada, or in one province. Federal incorporation online costs ${h.m(fed.register.online, 'cafed')}, plus ${h.m(fed.express, 'cafed')} for the express service. A named company also needs a corporate name search report, called a NUANS report, which Corporations Canada provides for ${h.m(fed.nameReport, 'cafed')} when you order it through its online service; a numbered company needs none. The federal annual return costs ${h.m(fed.annual.online, 'cafed')} each year and dissolution costs nothing. A federal company must also register in each province where it carries on business, at that province's fee. Incorporating in Ontario costs ${h.m(on.register.online, 'caon')} online, the annual return costs nothing, and articles of dissolution cost ${h.m(on.close.online, 'caon')}. Over five years, opened and closed, the registry fees come to ${h.m(pl('cafed', 5).total, 'cafed')} federally, before any provincial registration, and ${h.m(pl('caon', 5).total, 'caon')} in Ontario. Federal incorporation protects the name across Canada; provincial incorporation is simpler for a business that stays in one province.`;
    },
    faqs: (h) => {
      const { fed, on } = K(h);
      return [
        { q: 'Is it cheaper to incorporate federally or in Ontario?', a: `Federally the fee is lower, ${h.m(fed.register.online, 'cafed')} against ${h.m(on.register.online, 'caon')}, but a federal company doing business in Ontario must also register there as an extra-provincial corporation, and it pays a federal annual return each year. For a business that stays in Ontario, the totals end up close; the federal route mainly buys name protection across Canada.` },
        { q: 'Do I need a NUANS report to incorporate in Canada?', a: `Only for a named company. A numbered company, whose name is its number followed by Canada Inc. or Ontario Inc., needs no name search. Federally, Corporations Canada provides the report for ${h.m(fed.nameReport, 'cafed')} in its online service; in Ontario, an Ontario-biased report is bought from a private search provider.` },
        { q: 'What does the federal annual return cost?', a: `${h.m(fed.annual.online, 'cafed')} filed online, within 60 days after the anniversary of incorporation. Corporations that do not file can be dissolved by Corporations Canada. Ontario corporations file their annual return with the Ontario Business Registry for free. Either return is filed online in a few minutes, and the deadline runs whether or not a reminder arrives.` },
      ];
    },
    body: (h) => {
      const { fed, on, c, pl } = K(h);
      return `<h2>Company registration in Canada: the two routes side by side</h2>
${h.table(['Step', 'Corporations Canada', 'Ontario'], [
  ['Incorporate online', h.m(fed.register.online, 'cafed'), h.m(on.register.online, 'caon')],
  ['Express service', h.m(fed.express, 'cafed'), '–'],
  ['Name search report', h.m(fed.nameReport, 'cafed'), 'From a private provider'],
  ['Amend the articles', h.m(fed.amend, 'cafed'), h.m(on.amend, 'caon')],
  ['Annual return', h.m(fed.annual.online, 'cafed'), on.annual.online === 0 ? 'No fee' : h.m(on.annual.online, 'caon')],
  ['Dissolve', fed.close.online === 0 ? 'No fee' : h.m(fed.close.online, 'cafed'), h.m(on.close.online, 'caon')],
  ['Total over 5 years, opened and closed', h.m(pl('cafed', 5).total, 'cafed'), h.m(pl('caon', 5).total, 'caon')],
], `Online fees read on the ${h.P.sources.isedFees.label.en} and on the Ontario fee page`, ['l', 'r', 'r'])}
<p>The federal total leaves out the provincial registration a federal company needs where it does business: in Ontario, an extra-provincial registration with the Ontario Business Registry. The ${h.src('onFees', 'Ontario fee page')} lists it with the other Ontario fees.</p>
<h2>Federal incorporation, step by step</h2>
<ol>
<li><strong>Choose a numbered or named company.</strong> A named one needs a NUANS report showing the name is not too close to another.</li>
<li><strong>Prepare the articles,</strong> the registered office address and the directors. At least one director is required; Corporations Canada's guide sets out the rules on who can be a director.</li>
<li><strong>File online</strong> through the ${h.src('isedIncorp', 'Corporations Canada incorporation service')} and pay ${h.m(fed.register.online, 'cafed')}.</li>
<li><strong>Register in each province</strong> where the company carries on business, and with the Canada Revenue Agency for a business number, which is free.</li>
</ol>
<h2>Sole proprietors and trade names</h2>
<p>A sole proprietor does not register federally. In Ontario, trading under a name other than your own legal name means registering it with the Ontario Business Registry for ${h.m(c.caon.businessName.fee, 'caon')}, renewed every ${c.caon.businessName.years} years. A corporation that trades under a name other than its corporate name registers that operating name too. See ${h.a('trade-name-registration', 'trade name registration')}.</p>`;
    },
  },
});
