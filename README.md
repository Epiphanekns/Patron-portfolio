# Portfolio — Patron (Epiphane Kouassi)

Portfolio en Next.js (App Router) + Tailwind CSS, thème sombre / esthétique "terminal dev".

## Lancer en local

```bash
npm install
npm run dev
```

Ouvre http://localhost:3000

## Déployer

Le plus simple : [Vercel](https://vercel.com) (créateur de Next.js, gratuit pour un portfolio).

1. Pousse ce dossier sur un repo GitHub
2. Importe le repo sur vercel.com
3. Vercel détecte Next.js automatiquement, aucune configuration à faire

## Personnaliser

- **Projets** : liste `PROJECTS` en haut de `app/page.js`
- **Stack / compétences** : objet `SKILLS` dans `app/page.js`
- **Contact** : email et téléphone dans la section `#contact` de `app/page.js`
- **Couleurs** : `tailwind.config.js` (couleurs `ink`, `panel`, `amber`, `mint`, etc.)
- **Texte du terminal (hero)** : tableau `LINES` dans `components/Terminal.js`

## Stack technique

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Aucune dépendance externe pour les animations (pur CSS/React)
