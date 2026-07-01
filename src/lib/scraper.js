import axios from "axios";
import * as cheerio from "cheerio";

const MAX_PAGES = 3; // nombre maximum de pages à suivre

// Chaque "profil" décrit comment extraire les produits sur une famille de sites.
// On essaie les profils dans l'ordre et on garde le premier qui matche le HTML reçu.
const SITE_PROFILES = [
  {
    name: "woocommerce", // ex: scrapingcourse.com/ecommerce
    container: "li.product",
    nextPage: "a.next.page-numbers",
    extract: ($, el, pageUrl) => {
      const item = $(el);
      const title = item.find(".woocommerce-loop-product__title").text().trim();
      const price = item.find(".price").first().text().trim();
      const imgSrc = item.find("img").attr("src") || item.find("img").attr("data-src") || "";
      const href = item.find("a").first().attr("href") || "";
      const stock = item.hasClass("outofstock") ? "Rupture de stock" : "En stock";

      return {
        title,
        price,
        image: imgSrc ? new URL(imgSrc, pageUrl).href : "",
        link: href ? new URL(href, pageUrl).href : "",
        stock,
      };
    },
  },
  {
    name: "books-to-scrape", // ex: books.toscrape.com
    container: "article.product_pod",
    nextPage: "li.next a",
    extract: ($, el, pageUrl) => {
      const item = $(el);
      const title = item.find("h3 a").attr("title") || item.find("h3 a").text().trim();
      const price = item.find(".price_color").text().trim();
      const imgSrc = item.find(".image_container img").attr("src") || "";
      const href = item.find("h3 a").attr("href") || "";
      const inStock = item
        .find(".instock.availability")
        .text()
        .toLowerCase()
        .includes("in stock");

      return {
        title,
        price,
        image: imgSrc ? new URL(imgSrc, pageUrl).href : "",
        link: href ? new URL(href, pageUrl).href : "",
        stock: inStock ? "En stock" : "Rupture de stock",
      };
    },
  },
];

function detectProfile($) {
  return SITE_PROFILES.find((profile) => $(profile.container).length > 0) || null;
}

async function fetchHtml(url) {
  const { data } = await axios.get(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    timeout: 10000,
  });
  return data;
}

// Scrape le site fourni en suivant le lien "page suivante" trouvé dans le HTML,
// quel que soit le format d'URL utilisé par le site (s'adapte automatiquement).
export async function scrapeProducts(url) {
  if (!url) throw new Error("Aucune URL fournie");

  let currentUrl = url;
  let profile = null;
  let allProducts = [];

  for (let page = 1; page <= MAX_PAGES; page++) {
    let html;
    try {
      html = await fetchHtml(currentUrl);
    } catch (err) {
      if (page === 1) throw new Error("Impossible d'accéder à cette URL");
      break;
    }

    const $ = cheerio.load(html);

    if (!profile) {
      profile = detectProfile($);
      if (!profile) {
        throw new Error(
          "Structure de site non reconnue. Sites compatibles : scrapingcourse.com/ecommerce, books.toscrape.com"
        );
      }
    }

    $(profile.container).each((i, el) => {
      const product = profile.extract($, el, currentUrl);
      if (product.title) allProducts.push(product);
    });

    const nextHref = $(profile.nextPage).attr("href");
    if (!nextHref) break;
    currentUrl = new URL(nextHref, currentUrl).href;
  }

  return allProducts;
}