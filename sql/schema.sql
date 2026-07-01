-- Base de données du projet de scraping
-- Module : Langage du Web - Master RSI

CREATE DATABASE IF NOT EXISTS db_scrap_hajar;

USE db_scrap_hajar;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  price VARCHAR(50),
  image VARCHAR(500),
  link VARCHAR(500) UNIQUE,
  stock VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
