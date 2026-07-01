"use client";

import { useState } from "react";
import ProductsGrid from "./ProductsGrid";

export default function ProductsSection() {
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleLoad() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/products");
      const data = await res.json();

      if (data.success) {
        setProducts(data.products);
      } else {
        setError(data.message || "Erreur lors du chargement.");
      }
    } catch (err) {
      setError("Erreur réseau.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="flex justify-center mb-8">
        <button
          onClick={handleLoad}
          disabled={loading}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:opacity-50 text-white font-medium px-6 py-2.5 rounded-lg shadow-sm transition-all"
        >
          {loading && (
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          )}
          {loading ? "Chargement..." : "Afficher les produits enregistrés"}
        </button>
      </div>

      {error && (
        <p className="text-center text-red-600 bg-red-50 border border-red-100 p-3 rounded-lg mb-6 max-w-xl mx-auto">
          {error}
        </p>
      )}

      {products === null && !loading && !error && (
        <p className="text-center text-gray-400 text-sm">
          Cliquez sur le bouton pour afficher les produits stockés en base.
        </p>
      )}

      {products !== null && products.length === 0 && (
        <p className="text-center text-gray-500">
          Aucun produit en base. Lancez d'abord un scraping.
        </p>
      )}

      {products !== null && products.length > 0 && (
        <ProductsGrid products={products} />
      )}
    </div>
  );
}