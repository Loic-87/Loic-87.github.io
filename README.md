# Portfolio de Loïc Le Faucheur

Portfolio professionnel de développeur web junior (React, Node.js), réalisé en fin de formation Développeur Web et Web Mobile (GRETA du Limousin, en partenariat avec OpenClassrooms).

**Site en ligne : <https://loic-87.github.io/>**

Je cherche une alternance pour monter en compétence côté back-end, de préférence dans le jeu vidéo ou la cybersécurité.

## Ce que montre le site

Les sections suivent l'ordre de la page d'accueil :

1. **Compétences** : front-end, back-end, outils et savoir-être.
2. **Projets** : 6 projets de formation et 4 projets personnels (dont le stage Le Comptoir de la Moto), chacun avec une fiche détaillée (contexte, objectifs, stack, compétences, résultats, perspectives), des liens vers le code et vers une démo quand elle existe.
3. **À propos** : mon pitch, mon objectif d'alternance et ma façon de travailler.
4. **Parcours** : une frise chronologique, du plus récent au plus ancien.
5. **Hobbies** : le jeu vidéo (Broken Sunshine, un RPG au tour par tour conçu à trois) et la moto.
6. **Contact** : formulaire et liens (GitHub, LinkedIn, e-mail).

## Technologies

| Rôle | Outil |
| --- | --- |
| Interface | React 19 |
| Outil de build | Vite |
| Pages et navigation | React Router |
| Style | Tailwind CSS 4 |
| Animations | Framer Motion |
| Icônes | react-icons |
| Qualité du code | Oxlint |

## Lancer le projet en local

Prérequis : Node.js 22 ou plus récent.

```bash
git clone https://github.com/Loic-87/Loic-87.github.io.git
cd Loic-87.github.io
npm install
npm run dev
```

Autres commandes :

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement avec rechargement automatique |
| `npm run build` | Construit le site dans le dossier `dist` |
| `npm run preview` | Sert le site construit, à utiliser pour tester avec Lighthouse |
| `npm run lint` | Vérifie le code avec Oxlint |

## Structure du dépôt

```
src/
  components/   sections de la page d'accueil et petits composants réutilisables
  pages/        pages du site (accueil, détail d'un projet, page 404)
  data/         liste des projets (projects.js)
  assets/       images des projets
public/
  demos/        démos intégrées (Kasa, Sophie Bluel)
content/        textes de travail : fiches projets, pitch, mots-clés SEO, consignes
.github/workflows/deploy-pages.yml   déploiement GitHub Pages
netlify.toml                         configuration Netlify (redirections)
```

## Accessibilité, SEO et performance

- HTML sémantique (`header`, `nav`, `main`, `section`, `footer`), textes alternatifs sur les images, listes avec un nom accessible, navigation possible au clavier avec un focus visible.
- Titre, description et balises de partage renseignés dans `index.html`, avec des mots-clés issus de 3 offres d'emploi ciblées (voir `content/seo-keywords.md`).
- Mesures Lighthouse en local (décembre 2026) : performance 71, accessibilité 100, bonnes pratiques 100, SEO 100. La performance est le point à améliorer : images à convertir en WebP et à charger à la demande, et script JavaScript à découper.

## Déploiement

Le site est une application à page unique : toutes les adresses doivent renvoyer vers `index.html`.

- **GitHub Pages** : le workflow `.github/workflows/deploy-pages.yml` construit le site et le publie à chaque envoi sur la branche `master`. Il copie aussi `index.html` en `404.html` pour que les liens directs vers les pages de projets fonctionnent. Dans les paramètres du dépôt, la source de Pages doit être « GitHub Actions ».
- **Netlify** : `netlify.toml` indique la commande de build, le dossier publié et les redirections.

## Contact

- GitHub : <https://github.com/Loic-87>
- LinkedIn : <https://www.linkedin.com/in/lo%C3%AFc-le-faucheur-14a5023b4/>
- E-mail : loic.lf87@gmail.com
