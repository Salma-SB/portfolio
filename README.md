# Portfolio — Salma Sebbar

Portfolio one-page (React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lenis).

```bash
npm install
npm run dev       # serveur de développement → http://localhost:5173
npm run build     # vérification TypeScript + build de production dans dist/
npm run preview   # prévisualiser le build
npm run lint      # ESLint
```

---

## 1. Modifier le contenu : `src/data/portfolio.ts`

**Tout le texte du site est dans ce fichier.** Les composants n'ont aucune donnée en dur.

| Objet | Contenu |
| --- | --- |
| `profile` | nom, rôles du badge machine à écrire, accroche, e-mail, liens GitHub/LinkedIn, CV, image du hero |
| `navLinks` | liens de la navbar (l'`id` doit correspondre à l'`id` de la section) |
| `heroTechs` | pastilles technos du hero |
| `about` | titre, paragraphe et 3 cartes |
| `experiences` | expériences de la timeline (rôle, entreprise, badge, description, points « What I worked on », logo) |
| `featuredProject` | la grande carte DocMind (`demo: ''` → le lien « Live Demo » est masqué ; mettez une URL pour l'afficher) |
| `projects` | les 3 cartes de projets |
| `inProgressProject` | le bandeau « In progress » et la **roadmap** de la modale. La barre de progression = nombre d'étapes `done: true` / nombre total |
| `skillCategories` | les 4 colonnes de compétences (alimentent aussi la bande défilante) |
| `education`, `certifications`, `contact` | sections correspondantes (`url` optionnelle sur une certification → la carte devient un lien) |

### Icônes
Les champs `icon` prennent une clé définie dans [`src/lib/icons.ts`](src/lib/icons.ts) (`python`, `django`, `server`, `brain`, `bot`…).
Pour ajouter une icône : importez-la depuis `react-icons/si` (logos simple-icons) ou `lucide-react`, ajoutez-la à l'objet `icons`, et la clé devient utilisable (avec autocomplétion) dans `portfolio.ts`.

### SEO
Le titre, la meta description et les balises Open Graph sont dans [`index.html`](index.html) (statiques pour être lus par les robots).

---

## 2. Remplacer les images

Tout se trouve dans `public/`. Les chemins dans `portfolio.ts` partent de `public/` (ex. `'/logos/ocp.png'` → `public/logos/ocp.png`).

| Fichier | Usage | Si absent |
| --- | --- | --- |
| `public/cv-salma-sebbar.pdf` | bouton « Download CV » | ⚠️ **à ajouter** (sinon le téléchargement échoue) |
| `public/hero.webp` (ou `.png`) | illustration du hero → renseigner `profile.heroImage` | illustration SVG animée (laptop) |
| `public/logos/arimayi.png`, `public/logos/ocp.png` | logos de la timeline | nom de l'entreprise en dégradé |
| `public/projects/docmind.png` | capture d'écran DocMind | maquette d'interface intégrée |
| `public/og.png` | image de partage (1200×630) | déjà générée |
| `public/favicon.svg`, `public/apple-touch-icon.png` | favicon « S » néon | déjà générés |

**WebP (recommandé pour Lighthouse)** : déposez vos PNG/JPG puis lancez

```bash
npm run images
```

Le script crée une version `.webp` (max 1600 px de large) à côté de chaque image de `public/`, `public/logos/` et `public/projects/`. Remplacez ensuite l'extension dans `portfolio.ts` (ex. `'/projects/docmind.webp'`).

`npm run assets` régénère `og.png` et `apple-touch-icon.png` (modifiable dans `scripts/generate-assets.mjs`).

---

## 3. Déployer

### Vercel (le plus simple)
1. Poussez le projet sur GitHub.
2. Sur [vercel.com](https://vercel.com) → *Add New Project* → importez le dépôt.
3. Vercel détecte Vite automatiquement (`vercel.json` est déjà fourni). Rien d'autre à configurer.

### GitHub Pages
Un workflow est prêt : [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
1. Poussez sur la branche `main`.
2. Dans le dépôt GitHub : *Settings → Pages → Source : **GitHub Actions***.
3. Le site sera publié sur `https://<utilisateur>.github.io/<nom-du-depot>/`.

Le chemin de base est géré par la variable `BASE_PATH` dans [`vite.config.ts`](vite.config.ts) (le workflow la règle automatiquement sur `/<nom-du-depot>/`).
- Dépôt `<utilisateur>.github.io` ou domaine personnalisé : mettez `BASE_PATH: /` dans le workflow.
- Build manuel pour Pages : `npm run build:gh` (suppose un dépôt nommé `Portfolio`, sinon modifiez le script dans `package.json`).

---

## Structure

```
src/
├─ data/portfolio.ts        ← TOUT le contenu
├─ lib/
│  ├─ animations.ts         ← variantes Framer Motion partagées (fadeUp, stagger, scaleIn, slideInRight…)
│  ├─ icons.ts              ← registre des icônes + couleurs des marques
│  ├─ hooks.ts              ← prefers-reduced-motion, détection pointeur fin, section active
│  ├─ scroll.ts             ← Lenis + défilement vers les ancres
│  └─ asset.ts              ← préfixe les chemins de public/ avec le base path
├─ components/
│  ├─ Navbar, Hero, About, Experience, Projects, Skills, Education, Certifications, Contact, Footer
│  ├─ Background (halos + canvas d'étoiles), Cursor, ScrollProgress, Loader, BackToTop
│  ├─ HeroIllustration, RoadmapModal
│  └─ ui/ (SectionTitle, TiltCard, Magnetic, Typewriter, Marquee, SmartImage, Icon, Logo)
└─ index.css                ← thème Tailwind (palette néon `accent` cyan + `ember` rouge, keyframes), classes .glass, .neon-edge, .btn-primary…
```

## Animations & performance
- Seuls `transform` et `opacity` sont animés (le rétrécissement de la navbar est un calque mis à l'échelle, la barre de progression et la ligne de la timeline utilisent `scaleX`/`scaleY`).
- Fond d'étoiles en canvas : 35 particules sur mobile / 90 sur desktop, mis en pause quand l'onglet est caché.
- Curseur personnalisé, tilt 3D, parallaxe et effet magnétique : uniquement avec une souris (désactivés sur tactile).
- `prefers-reduced-motion` : plus de particules, de Lenis, de parallaxe, de marquee ni de machine à écrire ; il ne reste que des fondus.
