import "./globals.css";

export const metadata = {
  title: "Scraping E-commerce | Hajar",
  description: "Projet Next.js - Scraping de produits, Master RSI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col bg-gray-50">
        <header className="bg-gradient-to-r from-indigo-700 to-violet-700 text-white shadow">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-lg font-semibold">Scraping E-commerce</h1>
            <span className="text-sm text-indigo-100">
              Réalisé par Hajar Azlafi — Master RSI
            </span>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-gray-900 text-gray-300 text-center text-sm py-4">
          © 2025-2026 — Azlafi — Master RSI — Module Langage du Web — FST Settat
        </footer>
      </body>
    </html>
  );
}