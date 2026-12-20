# Portfolio de Mubarake Aderemou

Portfolio personnel de Mubarake Aderemou, Développeur Fullstack Junior basé à Abidjan, Côte d’Ivoire.

Le site présente les projets professionnels (PRINT-TECH STUDIO, JB CREATION) et académiques/personnels (MyContacts, Post-it App, Furniture Shop, Linkora, VortexADS, Concert Booking Platform), ainsi que le parcours professionnel, les formations, la certification et la stack technique.

## Développement

```bash
npm install
npm run dev
```

Le portfolio est disponible à l’adresse : https://portfolio-khaki-iota-91.vercel.app/

## Journal des modifications

### 20/12/2026 — Nouvelle direction artistique « Dark Minimalist Editorial »

**Identité visuelle & Uniformité monochrome**
- Passage à une palette sombre strictement uniforme sur l'ensemble du site : fond principal `#0A0A0A`, surfaces secondaires `#202020`, panneau latéral `#292929`, texte `#E8E8E8`, texte secondaire `#858585`, bordures `rgba(255,255,255,0.10)`, accent `#FFFFFF` (aucune alternance colorée ni dégradé)
- Typographie condensée expressive via `next/font/google` : **Oswald** (grands titres condensés), **Manrope** (corps de texte) et **JetBrains Mono** (index et métadonnées)
- Suppression complète de la photo personnelle (`/portrait.jpg` retirée du Hero et des composants) et recomposition du Hero sur toute la largeur

**Navigation, Compétences & Projets**
- **Panneau latéral (`#292929`)** (`Navbar.tsx`) : ouverture/fermeture animée, liens numérotés vers toutes les sections, GitHub, LinkedIn, Email et accès direct à la modale CV PDF (`CvModal.tsx`)
- **Compétences** (`Skills.tsx`) : grandes catégories condensées alignées à gauche (`FRONTEND`, `BACKEND`, `MOBILE`, `BASE DE DONNÉES`, `OUTILS`) et technologies confirmées à droite avec leurs logos officiels Devicon alignés uniformément
- **Projets** (`Projects.tsx`) : liste verticale numérotée (`01.` à `09.`) avec grands titres condensés, technologies et séparateurs fins à gauche + panneau d'aperçu visuel `sticky` à droite sur desktop (accordéon intégré sur mobile)
- **Autres sections** (`About.tsx`, `Experience.tsx`, `Education.tsx`, `Contact.tsx`, `Footer.tsx`) : harmonisées sur la même grille monochrome `#0A0A0A` / `#202020`, avec formulaire Web3Forms protégé contre le spam

**Vérifications**
- TypeScript (`npx tsc --noEmit`) : 0 erreur
- ESLint (`npm run lint`) : 0 erreur, 0 avertissement
- Build de production (`npm run build`) : succès (First Load JS `173 kB`, 6/6 pages statiques)
- Parité traductions FR / EN : 132 / 132 clés

### 20/12/2026 — Refonte intégrale « Hybrid Creative Editorial »

**Direction artistique & Identité visuelle**
- Refonte complète de l'interface vers une direction éditoriale contemporaine alternant surfaces sombres Graphite (`#101114`) et surfaces claires Ivoire (`#F2F0EA`) / Blanc (`#FFFFFF`), avec un accent Bleu électrique (`#315BFF`) réservé aux interactions et repères clés
- Typographie éditoriale chargée via `next/font/google` : **Space Grotesk** (Display), **Manrope** (Corps/UI) et **JetBrains Mono** (index et métadonnées)
- Nouveau Hero asymétrique sans écran de blocage, avec révélation cinétique par masques, localisation Abidjan, accès direct aux projets/CV (modale PDF + téléchargement) et intégration discrète du portrait réel (`/portrait.jpg`)

**Architecture des 7 sections & Contenus**
- **01 — Hero** (`Hero.tsx`) : composition typographique monumentale et parallaxe maîtrisée
- **02 — À propos** (`About.tsx`) : présentation concise et professionnelle sur fond Ivoire
- **03 — Compétences** (`Skills.tsx`) : matrice structurée en 5 catégories (Frontend, Backend, Mobile, Bases de données, Outils) sans pourcentages arbitraires
- **04 — Projets** (`Projects.tsx`) : mise en scène grand format asymétrique des projets professionnels (`PRINT-TECH STUDIO`, `JB CREATION`) sur fond Graphite, puis galerie éditoriale filtrable (Tous / Web / Mobile) des 7 projets académiques et personnels incluant `Transfer Online` (Flutter/Dart) et les liens mis à jour pour `Linkora` et `Post-it`
- **05 — Expérience** (`Experience.tsx`) : timeline architecturale incluant `Orange` (actuel, missions évolutives), `BTAS / Bamba Services` et `Moobicom`
- **06 — Formation & Certifications** (`Education.tsx`) : section dédiée regroupant Baccalauréat D (2022), BTS Informatique (2025), WeCode by Epitech (2026) et Essentiels de Python 1 (Python Institute / Cisco Networking Academy / Cybastion IT Academy — 2026)
- **07 — Contact** (`Contact.tsx`) : coordonnées complètes et formulaire Web3Forms renforcé contre le spam (champ honeypot `botcheck`, délai minimum de soumission, cooldown et validation stricte)

**Navigation, Animations & Traductions**
- Barre de navigation sticky adaptative (contraste automatique selon la section claire/sombre), indicateur actif animé (`layoutId`) et menu mobile plein écran
- Barre de progression de lecture et curseur créatif discret sur desktop uniquement, avec respect global de `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`)
- Traduction bilingue **FR / EN** intégrale couvrant 100 % des sections (135 clés vérifiées)
- Suppression des anciens composants obsolètes (`TechStack.tsx`, `FiberTransition.tsx`, `ParticleBackground.tsx`, `LoadingScreen.tsx`, `ThemeToggle.tsx`, `useTheme.ts`)

**Vérifications**
- TypeScript (`npx tsc --noEmit`) : 0 erreur
- ESLint (`npm run lint`) : 0 erreur, 0 avertissement
- Build de production (`npm run build`) : succès (First Load JS 174 kB, toutes routes statiques)

### 20/12/2026 — Projets professionnels, parcours Orange et actualisation des informations

**Projets**
- Ajout de PRINT-TECH STUDIO en projet professionnel (site vitrine client) avec une capture d'écran réelle du site et les technologies vérifiées dans le dépôt : Next.js, React, TypeScript, Tailwind CSS, GSAP et Lenis
- Conservation de JB CREATION à côté de PRINT-TECH STUDIO dans les projets professionnels
- Séparation visuelle en deux catégories : « Projets professionnels » et « Projets académiques & personnels »
- Vérification des liens de démonstration et des images des projets existants

**Parcours et statut**
- Ajout de l'expérience Orange / Orange Digital Center — Stagiaire en développement informatique, Pôle Développement informatique, depuis le 7 octobre 2026 (date de fin non affichée, statut « Aujourd'hui »)
- Présentation évolutive de l'expérience prête à recevoir les missions réelles
- Ajout de la certification « Essentiels de Python 1 » (2026)
- Actualisation du statut professionnel : en expérience professionnelle, ouvert aux opportunités futures compatibles avec la situation actuelle
- Localisation harmonisée : Abidjan, Côte d'Ivoire
- Suppression des expertises non confirmées (Docker, React Native) et de la mention non vérifiée « Lighthouse >95 »
- Mise à jour du CV PDF (certifications non confirmées retirées, stage Orange et PRINT-TECH STUDIO ajoutés)

**Traductions**
- Ajout des traductions FR/EN/ZH/AR pour PRINT-TECH STUDIO, les catégories de projets et le statut professionnel

**État de vérification**
- Responsive vérifié sur mobile et desktop
- Liens de démonstration testés (HTTP 200)
- Build de production exécuté avec succès

### 11/11/2026 — Stabilisation et nettoyage du projet

**Corrections critiques**
- Retour de Next.js 16.4.6 vers Next.js 15.5.29 (revert d'un `npm audit fix --force` accidentel qui avait introduit une breaking major)
- Ajout de `outputFileTracingRoot` dans `next.config.ts` pour corriger le warning "multiple lockfiles"
- Suppression du composant 3D orphelin `src/components/3d/TwistedCableScene.tsx` (150 lignes, non importé nulle part)

**Nettoyage**
- Suppression de `tsconfig.tsbuildinfo` (cache TypeScript régénéré au build)
- Suppression de `public/JB CREATION.png` (doublon : la version utilisée est `/images/projects/jb-creation.png`)
- Nettoyage du cache `.next/` et réinstallation propre des dépendances

**État de vérification**
- Build : succès en ~5s, toutes les routes statiques
- Dev : démarre proprement, aucun warning
- 6 vulnérabilités moderate restantes dans `@typescript-eslint/*` (devDependencies, non exécutées en production) — ignorées volontairement
