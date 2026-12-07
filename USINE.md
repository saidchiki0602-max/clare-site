# Claré — site clareapp.fr

Même gabarit « usine à sites » que travauxsanspiege.fr et kaertgroupe.com : **gabarit + données + audit**.

## Où sont les choses
- `src/data/pages/*.json` — balises Google (`title`, `description`) et FAQ de chaque page.
- `src/pages/guides/*.md` — les guides, un fichier par requête visée.
- `src/data/guides.json` — la liste des guides (accueil, sommaire, pied de page, guides liés).
- `src/data/seo.json` — l'étude de pertinence : requête visée par page, volumes du planificateur Google.
- `src/lib/app.ts` — adresse de l'appli (inscription, connexion), prix, contact. **Un seul endroit à changer.**
- `public/ecrans/` — vraies captures de l'appli (compte de démonstration « Camille »).
- `public/llms.txt`, `public/sitemap.xml`, `public/robots.txt` — **ajouter chaque nouvelle page dans les deux premiers.**
- `scripts/audit.mjs` — audit SEO/GEO lancé à chaque déploiement ; bloque la mise en ligne sur erreur ; page cachée `/audit/`.

## Commandes
- `npm run preview` — aperçu en fichiers plats. `npm run check` — build + audit, comme GitHub Actions.

## Règles
0. Pages de vente au tutoiement (comme l'appli), guides au vouvoiement. Angle : délégation.
1. Ton « assistant perso », jamais « assistant de vie ». Cible : entrepreneurs solo. Aucun exemple BTP.
2. On ne décrit que ce que l'appli fait vraiment. Pas de témoignage inventé.
3. Chaque page répond à sa question dans ses deux premières lignes et porte une FAQ balisée.
4. Chiffres de santé : sources publiques uniquement, citées en bas du guide.
