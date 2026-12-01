# Web Master Agency — site React + Vite

Site vitrine WMA (Accueil, L'agence, Nos services, Contact), en React 19, TypeScript, Vite, Tailwind CSS v4, React Router DOM, Motion et Embla.

## Lancer en local
```bash
npm install
npm run dev        # http://localhost:5173
```

## Production
```bash
npm run build      # vérifie les types puis génère dist/
npm run preview    # sert dist/ en local
npm test           # tests unitaires (formulaire, avis)
```

## Déployer `dist/`
Envoyez le contenu de `dist/` sur n'importe quel hébergement statique.
Le site est une application à page unique : toutes les URL doivent renvoyer `index.html`.
Fichiers déjà fournis :
- `public/.htaccess` (Apache / hébergements mutualisés type OVH, o2switch)
- `public/_redirects` (Netlify)
- `vercel.json` (Vercel)
Pour Nginx : `location / { try_files $uri $uri/ /index.html; }`

## Structure
- `src/pages/` — les 4 pages + 404
- `src/components/wma/` — en-tête, pied de page, héros, formulaire, partenaires, avis
- `src/lib/` — contenus des services, coordonnées, partenaires et témoignages
- `src/assets/images/` — logo, visuels des expertises et logos partenaires (vrais fichiers)
- `src/styles.css` — toute la direction artistique
