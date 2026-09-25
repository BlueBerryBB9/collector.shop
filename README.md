# Collector.shop - reproduction simplifiee

Version multi-pages HTML, CSS et JavaScript de l'application `collector-shop-api`, avec une petite API Node.js et PostgreSQL.

## Fonctionnalites conservees

- Accueil, catalogue, detail produit, connexion et panier
- Consultation d'un petit catalogue d'objets de collection depuis PostgreSQL
- Recherche par nom
- Filtres par categorie
- Panier persistant dans le navigateur
- Simulation d'une commande

L'authentification reste une simulation visuelle. Les roles vendeur/admin et l'API NestJS sont volontairement retires pour garder une reproduction legere.

## Demarrage local

```bash
npm install
npm run check
npm start
```

Puis ouvrir `http://localhost:4173`.

Le site peut aussi etre ouvert directement avec `public/index.html`, avec les donnees de secours du navigateur.

## PostgreSQL avec Docker

```bash
docker compose up --build
```

Le script `database/init.sql` cree les tables `products` et `users`, puis ajoute les produits de demonstration. Le compte de demonstration est `demo@collector.shop` avec le mot de passe `demo`.

## Configurations conservees

- `Dockerfile` pour lancer le serveur Node
- `docker-compose.yml` pour lancer le site et PostgreSQL
- `database/init.sql` pour creer et remplir la base de demonstration
- `.gitlab-ci.yml` et `.github/workflows/ci.yml` pour verifier les fichiers et construire l'image
- `.env.example` comme point de repere de configuration
