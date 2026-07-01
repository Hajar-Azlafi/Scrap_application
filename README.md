# Scraping E-commerce — Next.js + MySQL

Projet réalisé par **Hajar** — Master RSI — Module *Langage du Web*

Application Next.js (App Router) qui scrape les produits du site
[scrapingcourse.com/ecommerce](https://www.scrapingcourse.com/ecommerce),
les enregistre dans une base MySQL puis les affiche dans une interface web.

## Stack technique

- **Next.js 16** (App Router, JavaScript)
- **Tailwind CSS v4** pour le style
- **axios** + **cheerio** pour le scraping
- **mysql2** pour la base de données

## Structure du projet

```
src/
  app/
    layout.js          -> Header / Footer (nom de l'étudiant)
    page.js             -> Page d'accueil : lit et affiche les produits (DB)
    api/scrape/route.js -> Route API : lance le scraping + insertion DB
  components/
    ProductCard.js       -> Carte d'affichage d'un produit
    ScrapeButton.js       -> Bouton client qui déclenche le scraping
  lib/
    db.js                -> Connexion MySQL + requêtes (getProducts, saveProducts)
    scraper.js            -> Logique de scraping (axios + cheerio)
sql/
  schema.sql              -> Script de création de la base et de la table
```

## Installation

1. Installer les dépendances :
   ```bash
   npm install
   ```

2. Créer la base de données MySQL :
   ```bash
   mysql -u root -p < sql/schema.sql
   ```
   (Cela crée la base `db_scrap_hajar` et la table `products`.)

3. Copier le fichier d'environnement et adapter les identifiants MySQL :
   ```bash
   cp .env.example .env
   ```

4. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```

5. Ouvrir [http://localhost:3000](http://localhost:3000), puis cliquer sur
   **"Lancer le scraping"** pour récupérer les produits et les afficher.

## Fonctionnement

- Le bouton **"Lancer le scraping"** envoie une requête `POST /api/scrape`.
- Cette route (`src/app/api/scrape/route.js`) appelle `scrapeProducts()`
  (axios télécharge le HTML, cheerio extrait titre / prix / image / lien / stock),
  puis `saveProducts()` enregistre les produits en base (sans doublons grâce
  à la contrainte `UNIQUE` sur le lien produit).
- La page d'accueil (`src/app/page.js`) est un *Server Component* qui appelle
  `getProducts()` pour lire directement les produits stockés en base et les
  afficher sous forme de grille de cartes.

## Champs stockés en base

| Champ | Description |
|---|---|
| title | Titre du produit |
| price | Prix affiché |
| image | URL de l'image |
| link  | Lien vers la fiche produit |
| stock | "En stock" / "Rupture de stock" |
