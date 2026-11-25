import { describe, it, expect } from 'vitest';
import { plan, latePenalty, closing, businessNameCost, money } from './index';

// Barèmes lus le 2026-11-25 : Companies House (1er février 2026), ASIC (1er juillet 2026), CRO, ISED, Ontario, NZ (1er juillet 2022).
describe('création et frais annuels', () => {
  it('UK : 100 £ en ligne + 50 £ de déclaration par an', () => {
    const p = plan({ country: 'uk', structure: 'company', years: 3, method: 'online', close: true });
    expect(p.start).toBe(100); expect(p.yearlyTotal).toBe(150); expect(p.end).toBe(13); expect(p.total).toBe(263);
  });
  it('UK papier : 124 + 110/an + 18', () => {
    expect(plan({ country: 'uk', structure: 'company', years: 1, method: 'paper', close: true }).total).toBe(124 + 110 + 18);
  });
  it('UK le jour même : 156 £ au lieu de 100 £', () => {
    expect(plan({ country: 'uk', structure: 'company', years: 1, method: 'online', sameDay: true }).start).toBe(156);
  });
  it('Australie : 636 $ + 342 $/an, 70 $ pour une special purpose company, 52 $ de radiation, 65 $ de réservation', () => {
    expect(plan({ country: 'au', structure: 'company', years: 2, method: 'online', close: true, reserveName: true }).total).toBe(636 + 65 + 684 + 52);
    expect(plan({ country: 'au', structure: 'company', years: 2, method: 'online', specialPurpose: true }).yearlyTotal).toBe(140);
  });
  it('Irlande : papier inexistant pour la création, on retombe sur 50 € et on le signale', () => {
    const p = plan({ country: 'ie', structure: 'company', years: 1, method: 'paper' });
    expect(p.start).toBe(50); expect(p.fellBack).toBe(true);
  });
  it('NZ : 136,55 $ + 57,20 $/an, radiation gratuite', () => {
    const p = plan({ country: 'nz', structure: 'company', years: 5, method: 'online', close: true });
    expect(p.total).toBeCloseTo(136.55 + 5 * 57.2, 2); expect(p.end).toBe(0);
  });
  it('Canada : fédéral 200 $ + 12 $/an, Ontario 300 $ + 0 $/an + 25 $', () => {
    expect(plan({ country: 'cafed', structure: 'company', years: 4, method: 'online', close: true, reserveName: true }).total).toBeCloseTo(200 + 13.8 + 48, 2);
    expect(plan({ country: 'caon', structure: 'company', years: 4, method: 'online', close: true }).total).toBe(325);
  });
  it('entreprise individuelle : rien à payer au registre, sauf le nom', () => {
    for (const c of ['uk', 'ie', 'cafed', 'caon', 'au', 'nz'] as const) expect(plan({ country: c, structure: 'sole', years: 5, method: 'online' }).total).toBe(0);
  });
});

describe('nom commercial', () => {
  it('Australie : 3 ans à 108 $ battent 3 × 47 $ ; 4 ans = 108 + 47', () => {
    expect(businessNameCost('au', 1).amount).toBe(47);
    expect(businessNameCost('au', 2).amount).toBe(94);
    expect(businessNameCost('au', 3).amount).toBe(108);
    expect(businessNameCost('au', 4).amount).toBe(155);
    expect(businessNameCost('au', 6).amount).toBe(216);
  });
  it('Ontario : 60 $ par période de 5 ans ; Irlande : 20 € une fois ; fédéral = Ontario', () => {
    expect(businessNameCost('caon', 5).amount).toBe(60);
    expect(businessNameCost('caon', 6).amount).toBe(120);
    expect(businessNameCost('ie', 10).amount).toBe(20);
    expect(businessNameCost('cafed', 1).amount).toBe(60);
    expect(businessNameCost('uk', 3).amount).toBe(0);
  });
});

describe('retards et fermeture', () => {
  it('UK : 150 / 375 / 750 / 1 500 £, doublé deux années de suite', () => {
    expect(latePenalty('uk', 10).amount).toBe(150);
    expect(latePenalty('uk', 31).amount).toBe(150);
    expect(latePenalty('uk', 60).amount).toBe(375);
    expect(latePenalty('uk', 150).amount).toBe(750);
    expect(latePenalty('uk', 200).amount).toBe(1500);
    expect(latePenalty('uk', 60, true).amount).toBe(750);
    expect(latePenalty('uk', 0).amount).toBe(0);
  });
  it('Irlande : 120 € + 3 €/jour, plafond 1 200 €', () => {
    expect(latePenalty('ie', 10).amount).toBe(150);
    expect(latePenalty('ie', 360).amount).toBe(1200);
    expect(latePenalty('ie', 1000).amount).toBe(1200);
  });
  it('Australie : 102 $ dans le mois, 428 $ ensuite', () => {
    expect(latePenalty('au', 20).amount).toBe(102);
    expect(latePenalty('au', 40).amount).toBe(428);
  });
  it('restauration : 341 £, 300 €, 172,50 $ NZ', () => {
    expect(closing('uk', 'online').restore).toBe(341);
    expect(closing('ie', 'online').restore).toBe(300);
    expect(closing('nz', 'online').restore).toBe(172.5);
    expect(closing('cafed', 'online').close).toBe(0);
  });
  it('affichage : symbole distinct par pays', () => {
    expect(money(636, 'au')).toBe('A$636');
    expect(money(200, 'cafed')).toBe('CA$200');
    expect(money(136.55, 'nz')).toBe('NZ$136.55');
    expect(money(100, 'uk')).toBe('£100');
    expect(money(50, 'ie')).toBe('€50');
  });
});
