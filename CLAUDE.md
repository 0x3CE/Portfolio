# CLAUDE.md — Portfolio Aj

## Mission

Construire le portfolio personnel d'Aj, data engineer.
Le site présente deux choses au même niveau : des projets data/finance construits en public, et un parcours d'ultra-trail.
Cible principale : recruteurs et équipes data. Le site doit se lire en 30 secondes et donner envie d'ouvrir un projet.

**Discrétion** : jamais de mention d'une recherche d'emploi, d'un projet de départ, d'une destination ou d'une date de disponibilité, ni de lieu de résidence précis. Le site est en `noindex` (`robots` dans `app/layout.tsx`) : il n'apparaît pas dans les moteurs de recherche et se partage par lien direct. Ne pas retirer le `noindex` sans demande explicite d'Aj, et ne pas ajouter de `robots.txt` qui bloquerait l'exploration (les moteurs ne verraient plus le `noindex`).

Référence de style : https://www.thebrowser.company/ (page d'accueil et page « values »). On reprend des **principes** (sobriété, duo serif italique + mono espacé, beaucoup de vide, blocs de couleur éditoriaux, croquis au trait, annotations au feutre), jamais un asset, un texte, un logo, une illustration ou une police de la référence. Le détail est dans « Design ».

## Règles non négociables

1. **Aucune métrique inventée.** Pas de chiffres d'utilisateurs, de gains de temps ou de volumes tant qu'Aj ne les a pas fournis. Un champ vide reste `null` et le composant gère l'absence proprement.
2. **Statut explicite sur chaque projet** : `building` (en cours), `planned` (prévu), `shipped` (livré). Jamais de projet présenté comme livré s'il ne l'est pas.
3. **Aucun nom d'employeur, de client ou de schéma interne.** Tout projet pro est anonymisé (« distributeur B2B », « data warehouse miroir »).
4. **Tout le contenu vit dans `/content`**, jamais en dur dans les composants. Ajouter un projet ou une course = éditer un fichier, sans toucher au code.
5. Les `TODO` dans `/content` sont des trous à combler par Aj : ne pas les remplir avec des suppositions. En production, ne rien rendre plutôt qu'afficher « TODO ».
6. **Aucun secret dans le repo ni dans le bundle client.** Les tokens (GitHub, etc.) ne sont lus qu'au build via variables d'environnement.
7. **Lisibilité recruteur avant tout.** L'esthétique est éditoriale, mais chaque projet se comprend en 10 secondes : bloc « En bref » (statut, stack, liens) dans le premier écran.

## Stack

- Next.js (App Router) + TypeScript strict
- Tailwind CSS. Les couleurs qui suivent le thème sont des variables CSS (canaux RGB) déclarées dans `app/globals.css` et exposées dans `tailwind.config.ts` (`bg-bg`, `text-fg`, `text-fg/60`…). Pas de valeur magique dans les composants.
- `output: 'export'` : site 100 % statique. Les données dynamiques (heatmap) sont récupérées **au build** puis figées en JSON
- Contenu : fichiers TypeScript typés dans `/content` (pas de CMS)
- i18n : FR + EN via `/content/i18n.ts`, routes `/en` et `/fr`. EN par défaut, bascule visible dans la barre du haut
- Polices **auto-hébergées** : paquets `@fontsource` chargés par `next/font/local`. Le build n'appelle aucun service de polices externe (préchargement et police de repli ajustée conservés)
- Déploiement : Vercel ou Render (static site) + GitHub Action planifiée pour le rebuild quotidien
- Tests visuels : Playwright (screenshots desktop 1440px + mobile 390px, thèmes sombre et clair)

### Commandes

```bash
npm run dev            # serveur local (utilise /data/*.json existants)
npm run fetch:data     # récupère contributions GitHub → /data/contributions.json
npm run build          # fetch:data + build + export statique
npm run lint           # ESLint + tsc --noEmit
npm run shots          # Playwright : captures desktop/mobile, sombre/clair, dans /screenshots
```

## Structure

```
/app
  layout.tsx                    # polices, script de thème anti-flash
  globals.css                   # variables de thème, styles de base (.label, .mono-link, .prose-link)
  icon.svg                      # favicon (emblème simplifié)
  not-found.tsx                 # 404 bilingue
  /[locale]
    page.tsx                    # accueil
    /projects/page.tsx          # sommaire des projets
    /projects/[slug]/page.tsx   # page projet au format « notes »
    /trail/page.tsx             # saison, carnet de course, code + kilomètres
    /about/page.tsx             # stack, envies, contact
  /styleguide/page.dev.tsx      # hors production
/components
  TopBar.tsx  ThemeToggle.tsx  LocaleSwitch.tsx  SiteFooter.tsx  PageShell.tsx
  Emblem.tsx              # emblème circulaire (texte sur cercle + courbes de niveau)
  Headline.tsx            # accroche avec liens, depuis profile.headline
  Annotation.tsx          # titre avec mot barré et correction au feutre
  ColorBlock.tsx          # section jaune pleine largeur
  ChapterHeading.tsx      # gros chiffre pâle + titre + trait de feutre
  Scribble.tsx            # traits de feutre (souligné, rature)
  Sketch.tsx              # croquis au trait : montagne, pipeline, courbe
  ActivityHeatmap.tsx     # heatmap complète, navigable au clavier (commits ou km)
  HeatmapStrip.tsx        # heatmap compacte de l'accueil
  SeasonCalendar.tsx  RaceLog.tsx  StatusLabel.tsx  ProjectMedia.tsx
/content
  profile.ts  projects.ts  races.ts  pursuits.ts  i18n.ts  types.ts
/data
  contributions.json      # généré au build, commité en fallback
  training.json           # optionnel, voir « Heatmap course »
/scripts
  fetch-contributions.ts  fetch-repo-activity.ts  import-strava-csv.ts …
/public
  /media                  # images et vidéos d'Aj uniquement
```

## Contenu

### profile.ts

- `headline` : accroche de l'accueil. `[texte](projects)` et `[texte](trail)` deviennent des liens, `\n` marque le retour à la ligne sur grand écran. Actuelle : « Je construis des pipelines de données / qui tiennent la distance. » (EN : « I build data pipelines / that go the distance. »). Les deux sens de « tenir la distance » sont voulus.
- `emblem` : texte de l'emblème circulaire (haut, bas). Court, il passe en capitales.

### projects.ts

- Ordre du tableau = ordre d'affichage.
- Un projet `planned` sans `body` n'a **pas de page** : il apparaît sous « En préparation », titre et `oneLiner` seulement, sans lien. Pas de page vide.
- Format du `oneLiner` : un verbe + un résultat concret, une seule ligne. Tant qu'il n'y a pas de résultat, décrire ce que le projet fait, sans chiffre.
- Si `repo` est renseigné, la page projet affiche les commits des 12 dernières semaines de ce repo.
- Projet phare data engineering : `financial-reference-data` (registre LEI de GLEIF + ESMA FIRDS), `planned` tant qu'il n'a pas démarré.

### races.ts

- Une course `upcoming` dont le mois est passé s'affiche « résultat à venir » : renseigner `status`, `time` et `rank` dès qu'ils sont connus.
- La backyard est `upcoming` : elle apparaît dans le calendrier comme objectif, avec son bloc d'entraînement (`note`) en texte d'accompagnement.

### pursuits.ts

Deux listes courtes (data, trail), affichées sur la page À propos.

## Heatmap d'activité

### Commits GitHub

- Source : API GraphQL GitHub, `user(login) { contributionsCollection(from, to) { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } }` sur les 365 derniers jours.
- `scripts/fetch-contributions.ts` lit `GITHUB_TOKEN` (fine-grained, lecture seule, aucun scope repo nécessaire pour le calendrier public) et écrit `/data/contributions.json`.
- Si le token est absent ou l'API échoue : le build **ne casse pas**, il garde le dernier JSON commité et log un warning.
- Rebuild quotidien via `.github/workflows/rebuild.yml` (cron `0 5 * * *`) qui déclenche le deploy hook de l'hébergeur.
- Les contributions privées ne comptent que si Aj active « Private contributions » dans son profil GitHub. Ne pas contourner.

### Heatmap course (optionnelle, activée quand `/data/training.json` existe)

- Même composant, autre jeu de données : km courus par jour, depuis l'export Strava (voir README).
- Affichée sur la page trail, sous la heatmap de commits : les deux grilles alignées sur les mêmes semaines. C'est l'élément signature du site : code et kilomètres sur la même année.

### Composants

- `ActivityHeatmap` (page trail) : grille SVG 53 × 7, cases carrées de 11px, écart 3px, angles droits. 5 niveaux par quantiles sur les jours non nuls. Couleur = opacité croissante du texte principal (code) ou du feutre rouge (course) ; le niveau 0 reste neutre. Pas de vert GitHub. Tooltip au survol et au focus, navigation aux flèches dans un `role="grid"`. Mobile : 26 dernières semaines, scroll pour le reste. Légende « moins / plus » + total.
- `HeatmapStrip` (accueil) : même grille en cases de 8px, sans légende ni survol, résumé pour les lecteurs d'écran.

## Design

### Direction : éditorial sobre, inspiré de The Browser Company

Deux registres, comme la référence :
- **Accueil** : plein écran, tout centré, beaucoup de vide. Emblème, accroche en serif italique, deux rangées de liens mono, heatmap discrète.
- **Pages intérieures** : format « notes ». Titre serif gras, colonne étroite, chapitres numérotés, un bloc jaune pleine largeur avec un croquis au trait, des annotations au feutre rouge.

### Thèmes et couleurs

Deux thèmes : **sombre (défaut)** et clair. Sans JavaScript, le thème suit `prefers-color-scheme` ; le bouton « ■ THÈME » mémorise le choix (`localStorage`), appliqué avant le premier rendu par un script inline.

| Token | Sombre | Clair | Rôle |
|---|---|---|---|
| `bg` | `#1B1B1B` | `#EEEEE7` | fond |
| `fg` | `#FFFFFF` | `#1B1B1B` | texte principal |
| `fg2` | `#EEEEE7` | `#4A4A45` | liens mono au repos, texte secondaire |
| `dim` | `#A5A5A0` | `#60605A` | libellés, métadonnées |
| `marker` | `#F2564B` | `#BE3226` | feutre : annotations, soulignés, statut `building` |
| `yellow` | `#F8D94A` | idem | blocs de chapitre (texte `ink` dessus) |
| `blue` | `#0C50FF` | idem | sélection de texte uniquement |

- Contraste AA vérifié pour chaque couple texte/fond (tableau dans `/styleguide`). Le rouge feutre sur jaune ne sert qu'au décor, jamais au texte.
- Pas de dégradé, pas d'ombre portée, pas de coins arrondis, pas de pastille colorée : les statuts sont des mots en mono précédés d'un petit carré.

### Typographie

- **Newsreader** (variable, avec italique) : accroche en italique, titres en graisse 600, texte long 18px interligne 1.6, colonne de 62 caractères au plus.
- **DM Mono** 400 : navigation, libellés, métadonnées. Toujours en capitales, `letter-spacing: 0.15em`, 14px (12px pour les métadonnées).
- **Permanent Marker** : annotations uniquement, 1 à 3 mots par page, rouge feutre, légère rotation.
- Ce sont des substituts gratuits aux polices de la référence (Ivar Text, ABC Diatype Mono), qui sont sous licence payante : ne jamais les utiliser.

### Éléments graphiques

- **Emblème** : texte serif en capitales sur un cercle (`profile.emblem`), courbes de niveau au centre et un sentier en pointillés qui monte au sommet. Version simplifiée sans texte dans la barre du haut, le footer et le favicon. Jamais de globe : c'est le motif de la référence.
- **Croquis** (`Sketch`) : monotrait, `currentColor`, léger tremblement par filtre SVG. Pour un dessin fait main, déposer un SVG dans `/public/sketches` et l'afficher à la place.
- **Traits de feutre** (`Scribble`) : souligné en double passage sous chaque titre de chapitre ; rature pour les annotations.
- **Annotation** (`Annotation`) : un mot du titre barré, sa correction manuscrite au-dessus. Une par page au plus. Les lecteurs d'écran lisent le titre corrigé.
- Pas d'emoji décoratifs.

### Interactions

- Liens mono : contour pointillé 1px au survol et au focus, texte qui passe de `fg2` à `fg`. Ce contour est aussi le `:focus-visible` global.
- Liens dans le texte : soulignement pointillé 2px, plein au survol.
- Footer : « ▌© 2026▐ » avec un curseur qui clignote.
- `prefers-reduced-motion` : rien ne bouge.
- Interdits : bandes défilantes, parallaxe, scroll-jacking, animations d'entrée.

### Pages

1. **Accueil** — barre du haut (thème, langue), emblème, accroche, liens Projets / Trail puis À propos / GitHub / LinkedIn / E-mail, heatmap compacte, footer.
2. **Projets** — titre annoté, sommaire numéroté (chiffre pâle, titre en capitales, statut, `oneLiner`, stack), puis « En préparation ».
3. **Projet** — « Projet 01 », titre, `oneLiner` en italique, bloc « En bref » (statut, stack, commits récents, liens), chapitre « Notes » sur bloc jaune avec croquis, suite du récit, navigation.
4. **Trail** — titre annoté, saison sur bloc jaune (croquis montagne, calendrier 12 mois, bloc d'entraînement), carnet de course (tableau sur desktop, fiches sur mobile), code et kilomètres.
5. **À propos** — rôle et destination, stack, envies, contact.
6. **404** — croquis, « Hors sentier. », retour à l'accueil, en FR et en EN.

### Accessibilité et responsive

- Mobile d'abord. Vérifier chaque page à 390px et 1440px, dans les deux thèmes.
- Cibles tactiles ≥ 44px pour les liens de navigation.
- `lang` de la page porté par le conteneur de la locale (et posé sur `<html>` par le script de thème).
- Vidéos : `muted`, `playsInline`, `loop`, avec poster.

## Façon de travailler

1. Avant de coder une section, écrire en 5 lignes max ce qu'elle doit faire et la valider contre ce fichier.
2. Toute nouvelle brique visuelle passe d'abord par `/styleguide` (données factices **marquées comme factices**).
3. Après chaque changement visible : `npm run lint`, `npm run shots`, relire les captures desktop et mobile, sombre et clair.
4. Pas de dépendance ajoutée sans justification dans le commit.
5. Commits conventionnels (`feat:`, `fix:`, `content:`, `style:`, `data:`).
6. En cas de doute sur un contenu, poser la question plutôt que d'inventer.

## Définition de « terminé »

- [ ] Build statique sans erreur ni warning TypeScript, y compris sans `GITHUB_TOKEN`
- [ ] Heatmap alimentée par de vraies données, rebuild quotidien opérationnel
- [ ] Lighthouse ≥ 95 en performance, accessibilité, SEO
- [ ] Rendu vérifié à 390px et 1440px, thèmes sombre et clair
- [ ] FR et EN complets, aucun `TODO` visible en production
- [ ] Ajouter un projet ou une course = modifier uniquement `/content`
- [ ] `/styleguide` retiré du build de production
- [ ] Aucun asset, texte, logo ou police copié de la référence
