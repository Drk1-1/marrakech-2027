# Site de voyage entre amis

Un site d'une page pour organiser un voyage de groupe : villas, programme, activités, vols, voitures, calculateur de budget, infos pratiques et formulaire de réponse.

Il est hébergé gratuitement sur **GitHub Pages**. Les moteurs de recherche ne l'indexent pas (`robots.txt` + balise `noindex`), mais toute personne qui a le lien peut l'ouvrir.

## Les fichiers

| Fichier | Rôle | À modifier ? |
|---|---|---|
| `contenu.js` | Tout le contenu : textes, prix, liens, photos | **Oui, c'est le seul** |
| `img/` | Les photos | Oui, pour changer les images |
| `index.html` | La structure de la page | Non |
| `app.js` | Affiche le contenu et calcule le budget | Non |
| `style.css` | Les couleurs et la mise en page | Seulement pour changer le style |

## Modifier le site avec Claude

Ouvre ce dossier dans Claude Code et demande simplement ce que tu veux, par exemple :

- « Ajoute une activité kayak à 40 € par personne »
- « Change le prix de Villa Rosa à 3 900 € »
- « Mets Villa Jamal en premier avec un badge Notre choix »

Puis : « Publie les changements ». Claude enregistre (commit) et envoie sur GitHub (push). Le site en ligne se met à jour en une minute environ.

## Réutiliser pour un autre voyage

1. Sur GitHub, ouvre ce dépôt et clique **Use this template** (ou fais une copie du dossier).
2. Dans Claude Code, demande : « Adapte le site pour un voyage à Lisbonne du 3 au 10 juin 2028 ».
   Claude réécrit `contenu.js` et te dit quelles photos remplacer dans `img/`.
3. Active GitHub Pages sur le nouveau dépôt (Settings → Pages → Branch `main`, dossier `/root`).

## Voir le site sur ton ordinateur

Ouvre simplement `index.html` dans ton navigateur.
