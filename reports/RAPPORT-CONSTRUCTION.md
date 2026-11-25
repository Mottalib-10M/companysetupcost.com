# companysetupcost.com — état de construction (repris le 2026-11-25)

- Étape : 3 du §15.3, testeurs naïfs. `npm run check` à 0 (commit du tour 02).
- Tour 1 (build bafbf2e) : 5,7 / 4,7 / 5,3 → échec ; corrections dans le commit 1a27ab0.
- Tour 02 : pays vide par défaut (« Choose your country ») et mémorisé (localStorage, repli propre), pages de pays
  qui partent de leur pays, « Set by this page » et « change any figure » retirés (test de trame adapté dans le site,
  commenté), liste des 6 pays chiffrée tant que le pays n'est pas choisi, liens directs vers le service officiel
  (src/components/tools/official.tsx), intro d'accueil courte, menu court (3 pages hors menu, src/i18n/nav.ts).
- Suite : captures → 3 testeurs → `python3 ~/Documents/GitHub/_trame/check-test-naif.py <site> --moyenne-min=7`.
- Tour 02 (1f780ce) : 7/7/6, 7/6/5, 6/6/5 → 6,7 / 6,3 / 5,3. Corrections dans 253acca (voir tour02/synthese.md).
- Tour 03 : captures de 253acca en cours (dossier reports/test-naif-2026-11-25-tour03), dont 07 avec ?c=au et fermeture avec ?c=ie.
