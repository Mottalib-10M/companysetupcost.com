import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'strike-off-a-company', group: 'close', order: 4, tool: 'close', mini: 'co_uk', miniHref: 'companies-house-fees',
  outil: { country: 'uk', lockCountry: true },
  related: ['close-a-business', 'companies-house-fees', 'late-filing-penalties', 'register-a-limited-company'],
  sources: ['chStrikeOff', 'chClosing', 'chFees'],
  en: {
    slug: 'strike-off-a-company', nav: 'Close a UK company', card: 'Form DS01: the fee, the three-month rule, the Gazette notice and the risks.',
    title: 'Strike Off a Company in the UK: DS01 Fee and Steps 2026',
    description: 'Strike off a company in the UK with form DS01: the Companies House fee online and on paper, the three-month rules, the two-month notice and restoration.',
    h1: 'Strike off a UK limited company: form DS01, fee and timeline',
    intro: (h) => `Strike off a company in the UK: closing a solvent company that has stopped trading, with the Companies House fee read on ${h.date(h.P.retrieved_at)}.`,
    resume: (h) => {
      const { uk } = K(h);
      return `A UK limited company that no longer trades and owes nothing can be closed by asking Companies House to strike it off the register. The directors file form DS01, signed by the majority of them, and pay ${h.m(uk.close.online, 'uk')} online or ${h.m(uk.close.paper, 'uk')} on paper. The company must not have traded or sold stock in the last three months, must not have changed its name in that time, must not be threatened with liquidation and must have no agreement with creditors in place. Within seven days of applying, the directors send a copy of the application to shareholders, creditors, employees, pension trustees and HMRC. Companies House then publishes a notice in The Gazette; if nobody objects, the company is struck off two months later and dissolved by a second notice. Anything the company still owns at that moment, including money in its bank account, passes to the Crown. If something was forgotten, restoring the company costs ${h.m(uk.restore, 'uk')} by administrative restoration, or more through the court.`;
    },
    faqs: (h) => {
      const { uk } = K(h);
      return [
        { q: 'How long does it take to strike off a company with DS01?', a: 'At least three months in practice. The company must have stopped trading for three months before applying; Companies House then publishes a first Gazette notice and, if nobody objects within two months, strikes the company off and publishes a second notice. Objections from HMRC or a creditor suspend the process.' },
        { q: 'What happens to money left in the company bank account?', a: 'It passes to the Crown when the company is dissolved, as does any property left in the company’s name. Pay out what is left to shareholders, settle every debt and close the bank account before applying. Getting the money back afterwards means restoring the company first.' },
        { q: 'Can I strike off a company that owes money?', a: `The directors must tell every creditor, who can then object and stop the strike-off. A company that cannot pay its debts must go through insolvency instead, with a licensed insolvency practitioner. DS01 costs ${h.m(uk.close.online, 'uk')}; a liquidation costs thousands of pounds in fees.` },
      ];
    },
    body: (h) => {
      const { uk } = K(h);
      return `<h2>Before you apply</h2>
<p>A strike-off ends the company's legal existence. Everything has to be settled before, because nothing can be done in the company's name afterwards:</p>
<ul>
<li>Stop trading and wait three months, without selling stock or changing the company name.</li>
<li>Pay every creditor, including HMRC for corporation tax, VAT and PAYE, and file the final returns.</li>
<li>Pay out what is left to shareholders. Large sums may be better paid through a members' voluntary liquidation for tax reasons: ask an accountant.</li>
<li>Close the bank account and end contracts, leases and insurance in the company's name.</li>
</ul>
<p>The ${h.src('chClosing', 'GOV.UK guide to closing a limited company')} lists the alternatives when these conditions are not met.</p>
<h2>The application, step by step</h2>
<ol>
<li>File form DS01 online with Companies House, or on paper, signed by the majority of directors. Online it costs ${h.m(uk.close.online, 'uk')}, on paper ${h.m(uk.close.paper, 'uk')}.</li>
<li>Within seven days, send a copy to everyone who has an interest: shareholders, creditors, employees, managers or trustees of an employee pension fund, and any director who did not sign.</li>
<li>Companies House publishes a first notice in The Gazette. Anyone can object during the next two months.</li>
<li>Without objection, the company is struck off and a second notice dissolves it.</li>
</ol>
<p>Keep filing during the notice period if a filing falls due: the application can be withdrawn with form DS02 if the company starts trading again or a condition stops being met. The detail is on the ${h.src('chStrikeOff', 'GOV.UK strike-off page')}.</p>
<h2>The cost of getting it wrong</h2>
${h.table(['Situation', 'Fee'], [['Strike-off online (DS01)', h.m(uk.close.online, 'uk')], ['Strike-off on paper', h.m(uk.close.paper, 'uk')], ['Administrative restoration', h.m(uk.restore, 'uk')]], 'Companies House fees', ['l', 'r'])}
<p>Restoration also requires filing every overdue document and paying any late penalties. Applying to the court instead costs more, with legal fees on top. That is why a careful close-down beats a quick one.</p>
<h2>When a strike-off is not the right route</h2>
<p>If the company owes money it cannot pay, the directors must not use DS01: a creditor will object, and directors who keep trading while insolvent can become personally liable. A licensed insolvency practitioner handles a creditors' voluntary liquidation. If the company has substantial cash to return to shareholders, a members' voluntary liquidation, also run by an insolvency practitioner, can be more tax-efficient. The ${h.a('close-a-business', 'closing page')} compares the routes in the five countries.</p>`;
    },
  },
});
