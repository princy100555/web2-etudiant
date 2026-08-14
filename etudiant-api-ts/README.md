# etudiant-api-ts

API REST de gestion des etudiants, ecrite en TypeScript (ESM, sans CommonJS)
avec le framework Express.

## Architecture

Le code est separe en quatre packages, chacun avec une seule responsabilite :

- `src/models` : la structure de donnees `Etudiant`.
- `src/repositories` : l'acces aux donnees (`EtudiantRepository`, en memoire).
- `src/services` : la logique metier (`EtudiantService`).
- `src/controllers` : la traduction HTTP <-> service (`EtudiantController`).
- `src/routes` : le branchement des routes Express sur le controleur.

## Demarrage

```bash
npm install
npm run dev      # serveur de developpement avec rechargement automatique
npm run build    # compilation TypeScript vers dist/
npm start         # lance la version compilee
```

## Routes disponibles

| Methode | Chemin            | Description                     |
|---------|--------------------|----------------------------------|
| GET     | `/etudiants`       | Liste tous les etudiants         |
| GET     | `/etudiants/:id`   | Recupere un etudiant par id      |
| POST    | `/etudiants`       | Cree un etudiant                 |
| PUT     | `/etudiants/:id`   | Remplace un etudiant             |
| PATCH   | `/etudiants/:id`   | Met a jour partiellement         |
| DELETE  | `/etudiants/:id`   | Supprime un etudiant             |

## Conventions

- TypeScript strict, modules ESM (`"type": "module"`, imports en `.js`).
- Commits suivant la convention [Conventional Commits](https://www.conventionalcommits.org/).
