# Journal des modifications — clareapp.fr

## 2 janvier 2027 — contrôle des grands titres (préparé, en attente de l'accord de Saïd)
- Nouveau contrôle à chaque mise en ligne (`controle/titres.mjs`, le même sur tous les sites du groupe) : une page nouvelle, ou un grand titre (H1) modifié, est bloqué si le titre porte une suite après le mot-clé (deux-points, question, tiret), dépasse 8 mots ou 60 caractères, ou n'a pas de phrase dessous. Méthode SaaS, étape 3 : sur une page intérieure, le H1 est le mot-clé seul.
- Aucune page ne change. Les 15 pages déjà en ligne qui ne suivent pas cette règle gardent leur grand titre (liste dans `controle/titres-connus.json`) : on ne touche pas au H1 d'une page déjà référencée.

## 30 décembre 2026 — contrôle qualité commun (82 critères)
- Comptage des visites plus juste : une visite compte après un geste (doigt, souris, clavier) ou 5 secondes de page affichée, pour écarter une bonne partie des robots. Un appareil peut être exclu : adresse du site suivie de `#ne-pas-compter-partout` (tous les sites, l'un après l'autre), annulation par `#me-compter`. Les chiffres d'avant cette date ne sont pas comparables.
- Page confidentialité : lien « ne pas compter mes visites », ouvert à tous les visiteurs.
- Mesure des visites sans cookie, la même que sur les autres sites du groupe ; page confidentialité mise à jour. Pourquoi : savoir combien de personnes viennent, d'où, et sur quoi elles cliquent.
- Nouveau dossier `controle/`, identique sur tous les sites du groupe : fichiers, affichage dans un vrai navigateur, site publié. Les réglages du site sont dans `controle/reglages.json`.
- Titre de la page Guides remis au bon niveau pour Google, sans changement visible.
- Le site indique qu'il est prévu pour un fond clair, pour rester lisible quand le téléphone force le mode sombre.

## 18/12/2026
- 3 nouvelles pages visant des recherches d'outil (100 à 1 000 recherches/mois chacune, planificateur Google) : « Assistant personnel IA », « Quelle application pour s'organiser », « Alternative à Notion ». Pourquoi : aucune recherche d'outil n'arrivait sur le site, seulement des curieux (routine matinale, GTD). Ajoutées au sitemap, à llms.txt et au pied de page.
- Téléphone : le tableau à 4 colonnes du comparatif s'affiche en fiches.
- Guide « Charge mentale de l'entrepreneur » renforcé (13e sur Google) : tableau « une journée d'entrepreneur solo », section « Ce que Claré retire de votre tête » avec essai 14 jours et prix, 1 question FAQ. Pourquoi : règle « attirer des clients, pas des curieux » ; aucune recherche d'outil n'arrive encore sur le site.

## 15/12/2026
- L'application passe sur app.clareapp.fr (au lieu de clare-app-rho.vercel.app) : tous les boutons « Essai gratuit 14 jours » du site et la barre mobile y mènent. L'ancienne adresse redirige automatiquement (redirection permanente). Pourquoi : une adresse technique vercel.app fait peu sérieux au moment de s'inscrire, et Google affichait encore une vieille copie avec « 7 jours d'essai ».
- Appels à l'action : barre fixe en bas d'écran sur téléphone, sur toutes les pages (bouton « Essai gratuit 14 jours »). Pourquoi : le bouton du menu est caché sur mobile, aucun appel à l'action n'était visible pendant la lecture des pages longues (jusqu'à 20 écrans).
- Référencement : description de la page Tarif ramenée sous 155 caractères.
- Contrôle automatique : une description de plus de 155 caractères bloque désormais la mise en ligne.
- Vidéo de l'accueil : l'image affichée avant le chargement de la vidéo montre maintenant l'appli (le briefing du matin) au lieu de répéter le titre de la page.
- Réassurance : ligne légale en pied de page (SASU, capital, SIREN, RCS, contact, sans la commune) ; éditeur et contact ajoutés au bloc « Construit par un indépendant ».
- Accueil : vides réduits entre « deux métiers » et les gains, entre ChatGPT et le tarif, entre les guides et les questions.
- Non fait : avis, aimant « Programme Récupération », téléphone, médiateur.

## 14/12/2026
- Vidéo de l'accueil : ne se télécharge plus à l'arrivée (2 Mo). Elle se charge quand elle arrive à l'écran, ou au clic, puis se lance comme avant.
- GitHub Pages : « Enforce HTTPS » activé. http://clareapp.fr renvoie maintenant vers https (Google voyait chaque page en double).
- Search Console : accès du compte lescourtiersdulogis retiré.

## 11/12/2026
- Toutes les pages envoyées à Bing Webmaster (16 adresses). Le signal automatique IndexNow est refusé par Bing (à recontrôler).

## 10/12/2026
- Accueil allégé (1 668 → 1 050 mots). « Cinq minutes pour faire connaissance » déplacé sur la page Fonctionnalités.
