/**
 * Home page (pillar, RECETTE §5): the calculator first, then the quotable block, the comparison table and the text.
 * Every amount comes from the engine and params-2026.json, never typed by hand.
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { Country } from '../lib/engine/index';
type Home = Omit<PageText, 'slug' | 'card' | 'nav'>;

const K = (h: Helpers) => {
  const c = h.P.countries as any;
  const pl = (country: Country, years: number, close = true) => h.M.plan({ country, structure: 'company', years, method: 'online', close });
  return { c, pl };
};

/** Comparison table: every registry, every step, online fee. */
export const comparison = (h: Helpers) => {
  const { c, pl } = K(h);
  const rows = h.M.COUNTRIES.map((k: Country) => {
    const co = c[k].company;
    return [h.M.COUNTRY_NAME[k], h.m(co.register.online, k), co.annual.online === 0 ? 'No fee' : h.m(co.annual.online, k), co.close.online === 0 ? 'No fee' : h.m(co.close.online, k), h.m(pl(k, 5).total, k)];
  });
  return h.table(['Registry', 'Register a company', 'Yearly filing', 'Close (strike off)', 'Total over 5 years'], rows, `Official online fees, each in its own currency, read on ${h.date(h.P.retrieved_at)}`, ['l', 'r', 'r', 'r', 'r']);
};

export const HOME: Home = {
  title: 'Company Registration Cost 2026: UK, IE, CA, AU, NZ',
  description: 'Company registration cost in 2026, fee by fee: Companies House, CRO, Corporations Canada, Ontario, ASIC and NZ Companies Office, plus yearly fees and closure.',
  h1: 'Company registration cost 2026: what the registry charges',
  intro: 'Company registration cost: choose your country to see what the official registry charges to open, keep and close a company.',
  resume: (h) => {
    const { c, pl } = K(h);
    return `Company registration is cheaper than formation agents suggest, because to register you only have to pay the official fee: a formation agent is optional. Running the company has other costs, such as an accountant. In the United Kingdom, Companies House has charged ${h.m(c.uk.company.register.online, 'uk')} to register a limited company online since ${h.date(c.uk.feesFrom)}, and ${h.m(c.uk.company.annual.online, 'uk')} a year for the confirmation statement. In Ireland the Companies Registration Office charges ${h.m(c.ie.company.register.online, 'ie')} to register online and ${h.m(c.ie.company.annual.online, 'ie')} for each annual return. Corporations Canada charges ${h.m(c.cafed.company.register.online, 'cafed')} for a federal company and ${h.m(c.cafed.company.annual.online, 'cafed')} a year; Ontario charges ${h.m(c.caon.company.register.online, 'caon')} and nothing for the annual return. In Australia, ASIC charges ${h.m(c.au.company.register.online, 'au')} from ${h.date(c.au.feesFrom)} and ${h.m(c.au.company.annual.online, 'au')} for each annual review. In New Zealand the Companies Office charges ${h.m(c.nz.company.register.online, 'nz', 2)} including GST and ${h.m(c.nz.company.annual.online, 'nz', 2)} a year. Over five years, opened and closed, a company costs ${h.m(pl('uk', 5).total, 'uk')} in the United Kingdom and ${h.m(pl('au', 5).total, 'au')} in Australia. A sole trader registers for free everywhere: only a business name costs money, in Australia, Ireland and Ontario.`;
  },
  faqs: (h) => {
    const { c, pl } = K(h);
    return [
      { q: 'How much does it cost to register a company in 2026?', a: `The registry fee alone: ${h.m(c.uk.company.register.online, 'uk')} at Companies House, ${h.m(c.ie.company.register.online, 'ie')} at the Irish CRO, ${h.m(c.cafed.company.register.online, 'cafed')} federally in Canada, ${h.m(c.caon.company.register.online, 'caon')} in Ontario, ${h.m(c.au.company.register.online, 'au')} at ASIC and ${h.m(c.nz.company.register.online, 'nz', 2)} in New Zealand. A formation agent adds its own price on top; the registry fee does not change.` },
      { q: 'Is it cheaper to stay a sole trader than to open a company?', a: `At the registry, yes. Registering as a sole trader costs nothing in all five countries, and only a business name has a fee. A company pays to register, pays every year and pays to close: over five years ${h.m(pl('uk', 5).total, 'uk')} in the United Kingdom. Tax, liability and accounts weigh far more than these fees in the choice.` },
      { q: 'Which country has the cheapest company registration?', a: `Ireland charges the lowest registration fee, ${h.m(c.ie.company.register.online, 'ie')}, and Australia the highest, ${h.m(c.au.company.register.online, 'au')}. The yearly fees change the order over time: Ontario charges nothing for its annual return while ASIC charges ${h.m(c.au.company.annual.online, 'au')} each year. You can only register where you can meet the rules on directors and a registered address.` },
      { q: 'Do I pay anything every year after registering a company?', a: `Yes, in every country except Ontario. The yearly filing costs ${h.m(c.uk.company.annual.online, 'uk')} in the United Kingdom, ${h.m(c.ie.company.annual.online, 'ie')} in Ireland, ${h.m(c.cafed.company.annual.online, 'cafed')} federally in Canada, ${h.m(c.au.company.annual.online, 'au')} in Australia and ${h.m(c.nz.company.annual.online, 'nz', 2)} in New Zealand. Filing it late adds a penalty that can exceed the fee many times over.` },
      { q: 'How much does it cost to close a company?', a: `For a company that owes nothing: ${h.m(c.uk.company.close.online, 'uk')} online in the United Kingdom, ${h.m(c.ie.company.close.online, 'ie')} in Ireland, ${h.m(c.au.company.close.online, 'au')} in Australia and ${h.m(c.caon.company.close.online, 'caon')} in Ontario; Corporations Canada and the New Zealand Companies Office charge nothing. A company with debts it cannot pay needs a liquidator, which costs far more.` },
      { q: 'Why do formation websites quote higher prices than the registry?', a: 'They sell a package: the registry fee plus their own service, sometimes a registered office address, a bank account or legal documents. The registry fee is the same whoever files. You can file directly with the registry online, in your own name, without an agent, in all five countries.' },
      { q: 'Are the 2027 company registration fees known yet?', a: `Not on ${h.date(h.P.retrieved_at)}. ASIC indexes its fees each 1 July, Companies House reviews its fees from time to time, and the New Zealand Companies Office has consulted on new fees without adopting them. We add each new schedule the day it is published.` },
    ];
  },
  body: (h) => {
    const { c, pl } = K(h);
    const uk = c.uk.company, ie = c.ie.company, fed = c.cafed.company, on = c.caon.company, au = c.au.company, nz = c.nz.company;
    return `<h2>Company registration cost, country by country</h2>
<p>The table puts the four fees that every company pays side by side: the fee to register, the yearly filing, the fee to close, and the total over five years for a company that is opened, kept and closed. Each figure is the online fee read on the registry's own schedule; each currency stays as it is, because converting it would add an exchange rate the registry never charges.</p>
${comparison(h)}
<p>Two lessons come out of it. First, the fee to register is a small part of the bill once the company lasts: in Australia, five annual reviews cost more than twice the registration. Second, the countries that look cheap on day one are not always cheap over time. Ireland is cheapest to open and cheap to keep; Ontario costs more to open but charges nothing for its annual return.</p>
<!--mini:sole_vs_co-->
<h2>What you pay in the United Kingdom</h2>
<p>Companies House raised its fees on ${h.date(c.uk.feesFrom)}. Registering a private limited company online now costs ${h.m(uk.register.online, 'uk')}, on paper ${h.m(uk.register.paper, 'uk')}, and on the same day through software ${h.m(uk.sameDay, 'uk')}. The confirmation statement, due at least once every 12 months, costs ${h.m(uk.annual.online, 'uk')} online and ${h.m(uk.annual.paper, 'uk')} on paper. Changing the company name costs ${h.m(uk.changeName.online, 'uk')}. Closing a company that has stopped trading costs ${h.m(uk.close.online, 'uk')} online with form DS01, and bringing it back on the register later costs ${h.m(uk.restore, 'uk')}. The ${h.src('chFees', 'Companies House fee schedule')} lists every one. Detail on the ${h.a('register-a-limited-company', 'limited company registration page')} and on ${h.a('companies-house-fees', 'Companies House charges')}.</p>
<p>The fee that hurts is the one you did not plan: accounts filed late at Companies House cost ${h.m(c.uk.late.bands[0].fee, 'uk')} if they are up to a month late and ${h.m(c.uk.late.bands[3].fee, 'uk')} after six months, doubled when it happens two years running. That penalty is on the company, not the director, and Companies House sends it automatically.</p>
<h2>What you pay in Ireland</h2>
<p>The Companies Registration Office in Dublin charges ${h.m(ie.register.online, 'ie')} to register a company, online only, and ${h.m(ie.annual.online, 'ie')} for each annual return (form B1). Late returns are where costs pile up: ${h.m(c.ie.late.initial, 'ie')} plus ${h.m(c.ie.late.perDay, 'ie')} for each day late (${h.m(h.M.latePenalty('ie', 1).amount, 'ie')} after one day), up to ${h.m(c.ie.late.max, 'ie')} per return. Voluntary strike-off (form H15) costs ${h.m(ie.close.online, 'ie')} and restoration ${h.m(ie.restore, 'ie')}. A sole trader trading under a name other than their own registers it with the CRO for ${h.m(c.ie.businessName.fee, 'ie')}. The ${h.a('irish-company-registration', 'Irish company registration page')} goes through each step.</p>
<h2>What you pay in Canada: federal or provincial</h2>
<p>A Canadian business chooses where to incorporate. Federally, Corporations Canada charges ${h.m(fed.register.online, 'cafed')} to incorporate online, ${h.m(fed.express, 'cafed')} more for its express service, and ${h.m(fed.annual.online, 'cafed')} a year for the annual return. A federal company also registers in each province where it does business, at that province's own fee. In Ontario, incorporating provincially costs ${h.m(on.register.online, 'caon')}, the annual return costs nothing, and dissolution costs ${h.m(on.close.online, 'caon')}. A sole proprietor who trades under a name other than their own registers it in Ontario for ${h.m(c.caon.businessName.fee, 'caon')}, valid ${c.caon.businessName.years} years. The ${h.a('canadian-company-registration', 'Canadian company registration page')} compares the two routes.</p>
<h2>What you pay in Australia</h2>
<p>ASIC's fees rise every 1 July with inflation. From ${h.date(c.au.feesFrom)}, registering a proprietary company limited by shares costs ${h.m(au.register.online, 'au')}, reserving its name beforehand ${h.m(au.nameReservation, 'au')}, and each annual review ${h.m(au.annual.online, 'au')}, or ${h.m(au.annualSpecial, 'au')} for a special purpose company such as a self-managed super fund trustee. Paying late costs ${h.m(c.au.late.withinMonth, 'au')} within a month and ${h.m(c.au.late.afterMonth, 'au')} after that. Voluntary deregistration costs ${h.m(au.close.online, 'au')}. A sole trader gets an Australian Business Number for free and pays only for a business name: ${h.m(c.au.businessName.y1, 'au')} for one year or ${h.m(c.au.businessName.y3, 'au')} for three. Detail on the ${h.a('australian-company-registration', 'Australian company registration page')}.</p>
<h2>What you pay in New Zealand</h2>
<p>The New Zealand Companies Office charges ${h.m(nz.nameReservation, 'nz', 2)} to reserve a name, ${h.m(nz.register.online, 'nz', 2)} to incorporate and ${h.m(nz.annual.online, 'nz', 2)} for each annual return, GST included, under a schedule in force since ${h.date(c.nz.feesFrom)}. Removing a company from the register costs nothing; restoring it costs ${h.m(nz.restore, 'nz', 2)}. A sole trader needs no registration and can get a New Zealand Business Number for free. See the ${h.a('nz-company-registration', 'New Zealand company registration page')}.</p>
<h2>Sole trader or limited company: the registry bill</h2>
<p>Registering as a sole trader costs nothing at any registry in these five countries. You tell the tax office you have started, and in some places you get a business number, also free. The only fee is for a business name, and only where a business name register exists: Australia, Ireland and Ontario. In the United Kingdom and New Zealand a trading name costs nothing to the registry.</p>
<p>A company is a separate legal person: it pays to exist, every year. Over five years, opened and closed, it costs ${h.m(pl('uk', 5).total, 'uk')} in the United Kingdom, ${h.m(pl('ie', 5).total, 'ie')} in Ireland, ${h.m(pl('cafed', 5).total, 'cafed')} federally in Canada, ${h.m(pl('au', 5).total, 'au')} in Australia and ${h.m(pl('nz', 5).total, 'nz', 2)} in New Zealand. These are small sums next to the accountant a company usually needs, and next to the tax difference, which is why the choice is rarely made on registry fees. The ${h.a('sole-trader-vs-limited-company', 'sole trader or company page')} sets out what changes beyond the fees.</p>
<h2>Five steps to register a company, in every country</h2>
<ol>
<li><strong>Check the name.</strong> Each registry refuses a name too close to an existing one. Search its register first; reserve the name if the registry offers it (${h.m(au.nameReservation, 'au')} at ASIC, ${h.m(nz.nameReservation, 'nz', 2)} in New Zealand). See ${h.a('register-company-name', 'how to register a company name')}.</li>
<li><strong>Choose directors and shareholders.</strong> Every country requires at least one director. Australia and New Zealand require one who lives there (New Zealand also accepts one living in Australia who directs an Australian company), and Ireland requires one resident in the European Economic Area unless the company files a bond.</li>
<li><strong>Give a registered office address.</strong> It must be in the country of registration; it is public.</li>
<li><strong>File online and pay the fee.</strong> The registry checks who the directors are (in the United Kingdom each one verifies their identity with Companies House) and usually registers the company within a day or two.</li>
<li><strong>Register for tax.</strong> A separate step at the tax office, free, and not covered by the registry fee.</li>
</ol>
<p>Then the yearly cycle starts: a confirmation statement, annual return or annual review every year, and accounts where they must be filed. Miss it and the late fees start; miss it long enough and the registry strikes the company off on its own.</p>
<!--mini:late-->
<h2>Closing a company costs little, if you do it in order</h2>
<p>A company that has stopped trading, owes nothing and owns nothing can ask to be struck off. The fee is small: ${h.m(uk.close.online, 'uk')} in the United Kingdom, ${h.m(ie.close.online, 'ie')} in Ireland, ${h.m(au.close.online, 'au')} in Australia, ${h.m(on.close.online, 'caon')} in Ontario, nothing federally in Canada or in New Zealand. Everything the company still owns when it disappears passes to the state: in the United Kingdom, to the Crown. Bringing it back costs far more than closing: ${h.m(uk.restore, 'uk')} in the United Kingdom, ${h.m(ie.restore, 'ie')} in Ireland. The ${h.a('close-a-business', 'closing page')} gives the order to follow, and ${h.a('strike-off-a-company', 'striking off a UK company')} the detail for form DS01.</p>
<h2>What a formation agent adds, and what it does not</h2>
<p>The first results for company registration are formation agents, banks and accountants. Many show the registry fee next to their own package, and some still show an old fee: ${h.m(c.uk.previous.register, 'uk')} for a UK registration that has cost ${h.m(uk.register.online, 'uk')} since ${h.date(c.uk.feesFrom)}, or ASIC business name fees from before 1 July. An agent can save time, provide a registered office, or draft shareholder agreements; it cannot lower the registry fee, which is the same whoever files. This site gives only that official fee, dated and linked to the schedule, with no package to sell and no contact form.</p>
<h2>How this site counts</h2>
<p>Every fee comes from one data file, read on ${h.date(h.P.retrieved_at)} from the schedules of Companies House, the CRO, Corporations Canada, the Ontario Business Registry, ASIC and the New Zealand Companies Office. The calculator adds the registration, one yearly fee per year you keep the business, and the closing fee if you choose to close. It counts one yearly filing per year kept. Some registries set the first deadline earlier or later than the first anniversary (Ireland, six months after registration), which moves the total by one yearly fee at most. Tests check every amount against the schedule; the ${h.a('method', 'method page')} lists them.</p>
<p>No registry had published its 2027 fees on ${h.date(h.P.retrieved_at)}. ASIC indexes its fees on 1 July each year; the New Zealand Companies Office has reviewed its fees without yet adopting a new schedule. This page will show the new fees the day they are published, with their date.</p>`;
  },
};
