"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const EXAMPLE_SITES = [
  { label: "ScrapingCourse Demo", url: "https://www.scrapingcourse.com/ecommerce" },
  { label: "Books to Scrape", url: "https://books.toscrape.com/" },
];

export default function ScrapeButton() {
  const [url, setUrl] = useState(EXAMPLE_SITES[0].url);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const router = useRouter();

  async function handleScrape(e) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();

      if (data.success) {
        setMessage({ type: "success", text: `${data.count} produits récupérés` });
        router.refresh();
      } else {
        setMessage({ type: "error", text: data.message || "Le scraping a échoué" });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Erreur lors du scraping" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleScrape}
      className="max-w-xl mx-auto mb-10 bg-white border border-gray-200 rounded-2xl shadow-sm p-6"
    >
      <label htmlFor="scrape-url" className="block text-sm font-medium text-gray-700 mb-2">
        URL du site e-commerce à scraper
      </label>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          id="scrape-url"
          type="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://exemple-ecommerce.com"
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-50 text-white font-medium px-5 py-2.5 rounded-lg shadow-sm transition-all whitespace-nowrap"
        >
          {loading && (
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
          )}
          {loading ? "Scraping en cours..." : "Lancer le scraping"}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLE_SITES.map((site) => (
          <button
            key={site.url}
            type="button"
            onClick={() => setUrl(site.url)}
            className="text-xs px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
          >
            {site.label}
          </button>
        ))}
      </div>

      {message && (
        <p
          className={`mt-3 text-sm rounded-md px-3 py-2 ${
            message.type === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </p>
      )}
    </form>
  );
}