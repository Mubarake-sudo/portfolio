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
