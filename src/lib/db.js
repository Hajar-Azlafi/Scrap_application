import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "db_scrap_hajar",
  waitForConnections: true,
  connectionLimit: 10,
});

export async function getProducts() {
  const [rows] = await pool.query("SELECT * FROM products ORDER BY id DESC");
  return rows;
}

// Vide la table puis insère les nouveaux produits scrapés (transaction = tout ou rien).
// C'est ce qui corrige le bug : changer de site remplace bien l'ancien résultat.
export async function replaceProducts(products) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    await connection.query("DELETE FROM products");

    for (const p of products) {
      await connection.query(
        `INSERT INTO products (title, price, image, link, stock) VALUES (?, ?, ?, ?, ?)`,
        [p.title, p.price, p.image, p.link, p.stock]
      );
    }

    await connection.commit();
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
  return products.length;
}

export default pool;