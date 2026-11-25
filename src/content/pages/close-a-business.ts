import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'close-a-business', group: 'close', order: 0, tool: 'close',
  outil: { country: 'uk' },
  related: ['strike-off-a-company', 'late-filing-penalties', 'sole-trader-vs-limited-company', 'how-to-start-a-business'],
  sources: ['chStrikeOff', 'croFees', 'isedFees', 'onFees', 'asicDereg', 'nzRemoval'],
  en: {
    slug: 'close-a-business', nav: 'Close a business', card: 'Strike-off, deregistration or dissolution: the fee and the steps in five countries.',
    title: 'Close a Business in 2026: Strike-Off Fees in Five Countries',
    description: 'How to close a business in 2026: sole trader or company, the registry fee to strike off, deregister or dissolve in the UK, Ireland, Canada, Australia, NZ.',
    h1: 'Close a business: the registry fee and the steps, country by country',
    intro: 'Pick the country where the company is registered: you see the fee to close it, the waiting time, and what it costs to bring it back.',
    resume: (h) => {
      const { uk, ie, fed, on, au, nz } = K(h);
      return `Closing a business is cheap at the registry and expensive when done in the wrong order. A sole trader closes by telling the tax office and cancelling any business name, usually for free. A company that has stopped trading and owes nothing asks the registry to remove it. The fee is ${h.m(uk.close.online, 'uk')} online in the United Kingdom (form DS01), ${h.m(ie.close.online, 'ie')} in Ireland (form H15), ${h.m(au.close.online, 'au')} in Australia (form 6010), ${h.m(on.close.online, 'caon')} in Ontario, and nothing federally in Canada or in New Zealand. The registry publishes a notice and waits for objections: two months in the United Kingdom and in Australia, 20 working days in New Zealand. Whatever the company still owns when it disappears passes to the state. A company that cannot pay its debts cannot use these routes and needs a liquidator. Restoring a company later costs far more than closing it: ${h.m(uk.restore, 'uk')} in the United Kingdom, ${h.m(ie.restore, 'ie')} in Ireland, ${h.m(nz.restore, 'nz', 2)} in New Zealand${fed.revokeIntent ? `, and ${h.m(fed.revokeIntent, 'cafed')} federally in Canada just to revoke an intent to dissolve` : ''}.`;
    },
    faqs: (h) => {
      const { au, c } = K(h);
      return [
        { q: 'How do I close a sole trader business?', a: 'Tell the tax office you have stopped trading and file a final tax return. Cancel any business name registration, usually free, and any sales tax registration such as VAT or GST. There is no registry fee to close a sole trader business, because the business was never a separate legal person.' },
        { q: 'What does voluntary deregistration cost in Australia?', a: `${h.m(au.close.online, 'au')}, paid with form 6010, and not refunded if ASIC refuses the application. All members must agree, the company must have stopped business, hold assets under ${h.m(c.au.deregAssetLimit, 'au')}, have no liabilities and pay any outstanding ASIC fees. ASIC deregisters it two months after publishing a notice.` },
        { q: 'What is the difference between closing and liquidating a company?', a: 'Closing by strike-off or deregistration is for a company that owes nothing: the directors apply, the registry removes it. Liquidation is run by a licensed liquidator, who sells assets and pays creditors in a set order. It is required when debts cannot be paid, and costs far more.' },
        { q: 'Can a closed company be brought back?', a: 'Yes, in every country, by restoration or revival, when an asset was forgotten or a creditor needs it. The registry fee is higher than the fee to close, and the company must usually bring all its filings up to date. Some cases go to court, with legal costs on top.' },
      ];
    },
    body: (h) => {
      const { uk, ie, fed, on, au, nz, c } = K(h);
      const m = (x: number, k: any, d?: number) => (x === 0 ? 'No fee' : h.m(x, k, d));
      return `<h2>Close a business in this order, or it costs more</h2>
<ol>
<li>Stop trading and tell customers and suppliers.</li>
<li>Pay every debt, including tax, and file the final tax returns.</li>
<li>Distribute what is left to shareholders, then close the bank account.</li>
<li>Cancel business names, sales tax registrations and licences.</li>
<li>Apply to the registry, tell the people it asks you to tell (shareholders, creditors, staff), and wait for the notice period to run.</li>
</ol>
<h2>The fee to close, in every registry</h2>
${h.table(['Registry', 'How it is called', 'Fee to close', 'Fee to reopen later'], [
  ['Companies House (UK)', 'Voluntary strike-off, form DS01', m(uk.close.online, 'uk'), h.m(uk.restore, 'uk')],
  ['CRO (Ireland)', 'Voluntary strike-off, form H15', m(ie.close.online, 'ie'), h.m(ie.restore, 'ie')],
  ['Corporations Canada', 'Dissolution', m(fed.close.online, 'cafed'), 'No flat fee published'],
  ['Ontario Business Registry', 'Articles of dissolution', m(on.close.online, 'caon'), 'No flat fee published'],
  ['ASIC (Australia)', 'Voluntary deregistration, form 6010', m(au.close.online, 'au'), 'No flat fee published'],
  ['NZ Companies Office', 'Removal from the register', m(nz.close.online, 'nz'), h.m(nz.restore, 'nz', 2)],
], `Online fees read on ${h.date(h.P.retrieved_at)}`, ['l', 'l', 'r', 'r'])}
<h2>The same three conditions everywhere</h2>
<p>Every registry asks for the same thing before removing a company on request: it has stopped trading, it owes nothing, and nobody objects. The details differ. In the United Kingdom the company must not have traded for three months. In Australia all members must agree, the company's assets must be worth less than ${h.m(c.au.deregAssetLimit, 'au')} and it must not be party to legal proceedings, as set out on the ${h.src('asicDereg', 'ASIC deregistration page')}. In Ireland, form H15 needs a letter from Revenue saying it does not object, and the company must have stopped trading and have no assets and no debts left. In New Zealand the company needs a letter from Inland Revenue saying it does not object, dated within six months, and a shareholders' resolution, as explained on the ${h.src('nzRemoval', 'Companies Office removal page')}. Corporations Canada and Ontario set out their own conditions on the articles of dissolution.</p>
<h2>When the registry closes the company for you</h2>
<p>A company that stops filing is eventually removed by the registry on its own initiative. That is not a free way out. The directors remain answerable for what the company left unpaid, the assets go to the state, and bringing the company back costs the restoration fee plus every missed filing and late fee. In Ireland alone, each missing annual return can carry up to ${h.m(c.ie.late.max, 'ie')} in late fees.</p>
<p>For the detail of a UK strike-off, see ${h.a('strike-off-a-company', 'form DS01 step by step')}.</p>`;
    },
  },
});
