# companysetupcost.com — état de construction (2026-11-26, ARRÊTÉ à la demande de l'éditeur pendant le tour 07)

Étape 3 du §15.3, testeurs naïfs. **Non validé.** `npm run check` à 0 sur le dernier commit.
En pause : l'éditeur a validé une refonte de la trame (menu court, pays vide par défaut, texte de fond et sources
repliés sous le résultat), à porter dans ce site avant le prochain tour.

## Tours (moyennes Clarté / Facilité / Utilité)
| Tour | Commit testé | Notes (T1 · T2 · T3) | Moyennes |
|---|---|---|---|
| 1 | bafbf2e (sans git) | 6/5/5 · 6/5/6 · 5/4/5 | 5,7 / 4,7 / 5,3 |
| 02 | 1f780ce | 7/7/6 · 7/6/5 · 6/6/5 | 6,7 / 6,3 / 5,3 |
| 03 | 253acca | 7/6/6 · 7/7/6 · 7/7/8 | 7,0 / 6,7 / 6,7 |
| 04 | 574ef54 | 7/8/6 · 7/7/6 · 7/7/7 | 7,0 / 7,3 / 6,3 |
| 05 | fd6cf2d | 7/7/6 · 7/6/6 · 7/7/8 | 7,0 / 6,7 / 6,7 |
| 06 | b5a8d97 | 7/7/7 · 7/7/6 · 7/7/7 | 7,0 / 7,0 / 6,7 |
| 07 | 47f9cc8 | interrompu (stop de l'éditeur) | — |

Seul critère sous le seuil au tour 04 : Utilité (6, 6, 7).

## Fait dans ce site (lessons du jour)
- Pays vide par défaut (« Choose your country »), mémorisé entre pages (localStorage, repli propre) ; une page de pays part
  de son pays ; les mini-calculateurs suivent le pays (page, mémoire, calculateur principal) ; un pays venu du lecteur
  retire la mention « Example ».
- Libellés en clair : plus de « Set by this page » ni « change any figure » (test de trame adapté dans
  tests/trame-testeurs-naifs.test.ts, commenté).
- Tant qu'aucun pays n'est choisi : liste des 6 pays chiffrée et touchable.
- Liens directs vers le service officiel (src/components/tools/official.tsx) ; étapes de fermeture par pays.
- Résultat : comparaison des 3 types d'entreprise ; page « sole trader or company » ouverte sur la différence.
- Menu court (3 pages hors menu, src/i18n/nav.ts) ; intro d'accueil courte ; minis retirés de l'accueil.

## Corrections du tour 04 non encore testées (dernier commit)
Différence sole trader / société en tête de la page 07 ; délai irlandais (90 jours après l'avis CRO, art. 732
Companies Act 2014) et étapes irlandaises complétées ; « Include the fee… » sans montant avant le choix du pays ;
4 paliers de pénalité UK ; « Annual return fee, paid every year anyway » ; détail du nom commercial (A$202) ;
« Close the company » dans le tableau de l'accueil.

## Ce que les testeurs reprochent encore
1. Le vrai coût d'une société (comptable) n'est jamais chiffré (3/3 à chaque tour) : pas de barème officiel, à trancher
   par l'éditeur (ordre de grandeur sourcé ou non).
2. Accueil trop long, multi-pays (la refonte « texte de fond replié » devrait y répondre).
3. Jargon résiduel (CORE, H15, DS01, restoration, bond) et deux listes d'étapes sur la page de fermeture (générale + pays).
4. « Online / Paper » et « Might you reopen it later? » avant le chiffre de fermeture.

## Reprise
Porter la refonte de trame, `npm run check`, puis captures (`_trame/avec-verrou-playwright.sh node _trame/test-naif/captures.mjs
http://127.0.0.1:6127 <site>/reports/test-naif-2026-11-25-tour05/captures --langue=en-GB --aussi=...` ; la page de
fermeture avec `?c=ie` se capture dans un passage à part, car le script dédoublonne la même page) et trois nouveaux
testeurs ; `python3 ~/Documents/GitHub/_trame/check-test-naif.py <site> --moyenne-min=7`.

## Défaut de trame noté (pour l'éditeur)
- `captures.mjs` ne prend pas les pages du sitemap en local (sitemap au domaine de production) : seules l'accueil, le
  menu et `--aussi` sont capturés ; il dédoublonne aussi `/page/?c=xx` avec `/page/`.

## 2026-11-26 : trame portée + Utilité (tour 05)
- Trame 2026-11-25 portée (REPORT-SITES.md) : fichiers copiés ; libelles-trame, mini-types, format, MiniSim, MiniSimAutonome
  repris de la trame ; BaseLayout fusionné (navChoix, data-choix-nav, details name="menu", sub). MiniSim garde un ajout du
  site : il suit le pays choisi dans le calculateur principal (événement `csc-country`).
- Pays : champ `c` des minis en `def: 0, choisir, rapides, remember: 'csc-pays'`, valeur = rang dans COUNTRIES + 1
  (`paysNo`) ; CountryChips écrit la même clé et la même valeur (l'ancienne clé `csc-country` est abandonnée) ; pages
  de pays : `locked={['c']} defaults={{c}}`.
- Menu par situation : « Starting a company » · « Working on my own » · « Running or closing it » + « Your country ».
- Texte de fond replié : components/Fold.astro (chaque H2 en <details>, texte dans le HTML), accueil et pages.
  Accueil : outil, phrase-résumé, sections repliées, liens par sujet.
- Fermeture : seul le pays est demandé ; le prix vient tout de suite ; papier et « remettre la société plus tard » sont
  des lignes du résultat, plus des questions. Une seule liste d'étapes (celle du pays) : la liste générale du corps est
  retirée. Sigles dits en clair (« Strike-off form (DS01) », « the CRO website », « bond » expliqué).
- Coût du comptable : NON chiffré (en attente de la décision de l'éditeur).
- Verrou Playwright très encombré la nuit du 26 (un job seo-platform le tient > 1 h) : check, commit et captures
  enchaînés sous un seul verrou (scratchpad csc-t05.sh).

## Arrêt du 2026-11-26 (demande de l'éditeur : la factory est corrigée à la source, tours faussés)
- Dernier commit testable : 47f9cc8 (corrections du tour 06), `npm run check` à 0 sur ce commit (sous le verrou).
- Tour 07 : captures faites (reports/test-naif-2026-11-26-tour07/captures, version.txt), testeurs lancés puis
  interrompus par le stop ; leurs rapports éventuels ne comptent pas. Pas de synthèse.
- Tours 05 et 06 : synthèses dans leurs dossiers. Utilité à 6,7 aux deux tours (seuil 7) ; Clarté 7,0.
- Reproches qui restent : comptable non chiffré (attente de l'éditeur) ; pénalité d'exemple à 45 jours jugée
  inquiétante ; contenu replié peu ouvert ; défauts qui changent d'une page à l'autre (1 an / 5 ans).
- Serveurs de prévisualisation arrêtés.

## Défauts de trame rencontrés (pour l'éditeur)
- Menu mobile `details name="menu"` (rubriques exclusives) : `captures.mjs` « déplie toutes les rubriques » mais n'en
  montre qu'une (la dernière) ; les testeurs ne voient pas le menu entier.
- `astro preview` écoute en IPv6 (localhost) seulement : `curl http://127.0.0.1:6127` échoue ; il faut `--host 127.0.0.1`.
- Mention d'exemple de la trame : « Type your own figures above » alors que, sur téléphone, le résultat est sous les
  champs mais la mention en haut de la carte ; un pays retenu (mémoire) suffisait à la retirer (corrigé ici dans LateTool).
- Bouton « Back to Ireland » (`data-retour`) lu comme une erreur sur une page d'un autre pays (retiré ici).
- Verrou Playwright : `lockf` n'est pas équitable ; avec 50 à 70 attentes et des jobs de 1 à 2 h (-t 7200/21600),
  le wrapper (-t 600) échoue en boucle (75) : plusieurs heures perdues cette nuit.
- Mon écart : deux scripts Playwright (check-url-propre, check-nombres) lancés une fois hors verrou pendant
  l'attente, et une file prise par `lockf` direct (même fichier) avant le rappel du coordinateur.

## 2026-11-26 (suite) : PILOTE de la factory corrigée — portage du 2026-11-26, tour 08
- Portage (REPORT-SITES.md §2026-11-26) par fusion à trois voies (base = banc-A c78775f, la trame du 25/11) :
  copiés mini-etat, mini-types, MentionExemple, NumberField, Clamp, Sources, LegalIdentity, Fond, gen-flag-icon,
  tests 11-26 et 11-14 ; fusionnés sans conflit libelles-trame, MiniSimAutonome, GuideLayout, tests 11-25 et
  testeurs-naifs, check-trame, check-simulateurs, check-cookies, check-layout ; à la main : MiniSim (garde l'événement
  `csc-country` et l'absence du bouton « Back to »), kit.tsx (garde `rappel` et la carte sans fond tant qu'il n'y a pas de
  résultat, prend `lang`/`exemple`), PageLayout (sources en <details> de la trame, gris navy-700 du site pour le
  contraste), BaseLayout (2 blocs : `navChoix`, `data-nav-liens text-white`, plus de text-navy-700 sur bandeau bleu).
- Outils maison (CostTool, LateTool, CloseTool) : mention d'exemple posée par `Shell` (`exemple`, seulement une fois un
  pays affiché) ; la liste des pays (PickList) porte `data-attente`.
- Personnage d'exemple unique : params-2026.json `exemple.valeurs` { y: 5, x: 1, d: 10 } ; plus de 1 an / 3 ans / 5 ans
  selon la page ni de 45 jours (10 jours) ; minis et outils lisent ces valeurs.
- Type d'entreprise en 3 boutons (Toggle) au lieu d'une liste ; minis en doublon retirés (late sur
  register-a-limited-company, co_caon sur trade-name-registration).
- Replis (Fold) : bouton « Open ▾ / Close ▴ » au lieu d'un « + » ; phrase sans position.
- package.json : `check` = `check:statique` + `check:navigateur` (sous verrou) ; `preview --host 127.0.0.1`.
- Comptable : toujours NON chiffré (décision de l'éditeur en attente).
