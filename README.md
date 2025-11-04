# Project2BCI19

This repository now bundles an Angular front-end and an Express + MongoDB back-end used to exposer des ressources liées à une médiathèque d'animés.

## Prérequis

- Node.js 16+
- Une instance MongoDB (locale ou distante)

Définissez les variables d'environnement suivantes selon votre contexte :

- `MONGODB_URI` – chaîne de connexion MongoDB (par défaut `mongodb://127.0.0.1:27017`)
- `MONGODB_DB` – nom de la base de données (par défaut `anime-library`)
- `PORT` – port du serveur d'API (par défaut `4000`)

## API Express

### Installation des dépendances

```bash
npm install
```

### Peupler la base de données de démonstration

```bash
MONGODB_URI="mongodb://127.0.0.1:27017" MONGODB_DB="anime-library" npm run seed:server
```

Le script crée un éditeur (« Kana Publishing ») et ajoute deux animés complets, incluant saisons, épisodes et liens vidéo simulés.

### Lancer le serveur

```bash
MONGODB_URI="mongodb://127.0.0.1:27017" MONGODB_DB="anime-library" npm run start:server
```

Le serveur répond sur `http://localhost:4000` et expose les endpoints suivants :

| Méthode | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Vérification de l'état du service |
| `GET` | `/api/animes` | Liste des animés avec résumé, genres et éditeur |
| `GET` | `/api/animes/:animeId` | Détails complets d'un animé (slug ou ObjectId) |
| `GET` | `/api/animes/:animeId/seasons` | Saisons disponibles pour un animé |
| `GET` | `/api/animes/:animeId/seasons/:seasonNumber/episodes` | Épisodes d'une saison |
| `GET` | `/api/animes/:animeId/seasons/:seasonNumber/episodes/:episodeNumber` | Détails d'un épisode, incluant l'URL du lecteur |

L'identité de l'éditeur est fournie via le champ `publishedBy` sur toutes les réponses pertinentes.

## Front-end Angular

Les commandes héritées de la configuration Angular CLI restent disponibles :

- `npm start` – démarre le serveur de développement Angular sur `http://localhost:4200/`
- `npm run build` – produit un build de production dans `dist/`
- `npm test` – lance la suite de tests Karma
