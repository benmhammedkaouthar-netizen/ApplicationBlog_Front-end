📁 DOSSIER IMAGES ARTICLES
===========================

Dépose ici les images que tu veux utiliser pour tes articles.

FORMATS ACCEPTÉS : JPG, JPEG, PNG, WEBP, GIF
TAILLE CONSEILLÉE : max 2 Mo par image
DIMENSIONS RECOMMANDÉES : 1200 x 630 px (ratio 16/9)

COMMENT UTILISER UNE IMAGE :
─────────────────────────────
Option 1 — Via le formulaire éditeur (recommandé)
  → Dans l'éditeur d'article, clique sur la zone "Image de couverture"
  → Glisse/dépose ton image ou clique pour choisir
  → L'image est uploadée automatiquement sur ton serveur Spring Boot

Option 2 — Image locale (dev uniquement)
  → Dépose l'image ici dans ce dossier
  → Dans l'éditeur, entre l'URL : /images-articles/mon-image.jpg

ENDPOINT SPRING BOOT REQUIS :
  POST /api/upload
  Body: multipart/form-data avec champ "file"
  Réponse attendue: { "url": "https://..." }
