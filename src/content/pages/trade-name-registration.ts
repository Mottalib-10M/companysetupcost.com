import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'trade-name-registration', group: 'names', order: 3, tool: 'cost', mini: 'co_caon', miniHref: 'canadian-company-registration',
  outil: { country: 'caon', structure: 'soleName', years: 5 },
  related: ['register-a-business-name', 'canadian-company-registration', 'register-company-name', 'sole-trader-registration'],
  sources: ['onFees', 'isedFees', 'ieBusinessName', 'asicBusinessName'],
  en: {
    slug: 'trade-name-registration', nav: 'Trade names (Canada)', card: 'Operating name in Ontario, trading name for companies, and what each costs.',
    title: 'Trade Name Registration 2026: Ontario and Other Registries',
    description: 'Trade name registration in 2026: when a sole proprietor or a corporation must register an operating name, Ontario\'s five-year fee, and rules elsewhere.',
    h1: 'Trade name registration: when it is required and what it costs',
    intro: 'A trade name, or operating name, is the name a business uses with customers when it differs from its legal name. The rules and fees by registry.',
    resume: (h) => {
      const { c, fed } = K(h);
      return `A trade name is the name a business shows to customers when it is not the owner's legal name or the corporation's registered name. In Canada the term is common: a sole proprietor in Ontario who trades as anything other than their own first and last name registers the name with the Ontario Business Registry for ${h.m(c.caon.businessName.fee, 'caon')}, valid ${c.caon.businessName.years} years, and renews it for the same fee. A corporation that operates under a name other than its corporate name registers that name too, in each province where it uses it. Corporations Canada does not register trade names: a federal corporation registers its operating names with the provinces, after paying ${h.m(fed.register.online, 'cafed')} to incorporate. Elsewhere the same idea is called a business name: ${h.m(c.au.businessName.y1, 'au')} a year with ASIC in Australia and ${h.m(c.ie.businessName.fee, 'ie')} once with the CRO in Ireland. The United Kingdom and New Zealand have no trade name register. In every country, a registered trade name is a record, not a right: only a registered trade mark protects the name against others.`;
    },
    faqs: (h) => {
      const { c } = K(h);
      return [
        { q: 'Is a trade name the same as a business name?', a: 'Yes in practice: both mean the name a business uses publicly when it differs from its legal name. Canada and the United States tend to say trade name or operating name, Australia and Ireland say business name. The registration rules and fees depend on the registry, not on the word used.' },
        { q: 'Does an Ontario corporation need to register its trade name?', a: `Yes, if it carries on business under any name other than its exact corporate name, including its number company name with a brand. The registration costs ${h.m(c.caon.businessName.fee, 'caon')} for ${c.caon.businessName.years} years with the Ontario Business Registry. Operating under an unregistered name can lead to a fine and limits the right to sue under that name.` },
        { q: 'Is a trade name protected once registered?', a: 'No. The registration shows the public who is behind the name. It does not prevent another business from using a similar name, and it does not override a trade mark. A registered trade mark is the only national protection for a name.' },
      ];
    },
    body: (h) => {
      const { c, nm } = K(h);
      return `<h2>Ontario: the fees</h2>
${h.table(['Item', 'Ontario Business Registry'], [['Register a business name', h.m(c.caon.businessName.fee, 'caon')], ['Validity', `${c.caon.businessName.years} years`], ['Renew', h.m(c.caon.businessName.fee, 'caon')], ['Change or cancel', 'No fee'], ['Over 10 years', h.m(nm('caon', 10).amount, 'caon')]], `${h.P.sources.onFees.label.en}`, ['l', 'r'])}
<p>The fee is the same for a sole proprietor, a partnership and a corporation registering an operating name. It is listed with every other Ontario fee on the ${h.src('onFees', 'Ontario fee page')}.</p>
<h2>Who must register</h2>
<ul>
<li><strong>A sole proprietor</strong> who uses anything other than their own name: a brand, or their name followed by words such as Consulting or Plumbing.</li>
<li><strong>A partnership</strong> trading under a name other than the partners' names.</li>
<li><strong>A corporation</strong> using a name other than its corporate name, including a numbered company trading under a brand.</li>
</ul>
<p>A sole proprietor who trades only under their own first and last name, with nothing added, registers nothing.</p>
<h2>Trade names in the other countries</h2>
${h.table(['Country', 'What it is called', 'Fee'], [['Australia', 'Business name (ASIC)', `${h.m(c.au.businessName.y1, 'au')} a year or ${h.m(c.au.businessName.y3, 'au')} for 3 years`], ['Ireland', 'Business name (CRO)', `${h.m(c.ie.businessName.fee, 'ie')} once`], ['United Kingdom', 'Trading name, no register', 'No fee'], ['New Zealand', 'Trading name, optional on the NZBN', 'No fee']], 'Registry fees for a trading name', ['l', 'l', 'r'])}
<p>Detail on each in ${h.a('register-a-business-name', 'register a business name')}.</p>
<h2>Trade name or a company of your own?</h2>
<p>A trade name costs little and changes nothing about who is liable: the sole proprietor remains personally responsible for the business's debts. Incorporating creates a separate legal person, at a higher cost each year. The ${h.a('canadian-company-registration', 'Canadian registration page')} compares federal and Ontario incorporation.</p>`;
    },
  },
});
