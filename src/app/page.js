import ScrapeButton from "@/components/ScrapeButton";
import ProductsSection from "@/components/ProductsSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
          Produits scrapés
        </h2>
        <p className="text-gray-500 mt-2">
          Base de données :{" "}
          <span className="font-medium text-indigo-600">db_scrap_hajar</span>
        </p>
      </div>

      <ScrapeButton />
      <ProductsSection />
    </div>
  );
}