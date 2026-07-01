import { NextResponse } from "next/server";
import { scrapeProducts } from "@/lib/scraper";
import { replaceProducts } from "@/lib/db";

export async function POST(request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { success: false, message: "URL manquante" },
        { status: 400 }
      );
    }

    const products = await scrapeProducts(url);

    if (products.length === 0) {
      return NextResponse.json({
        success: false,
        message: "Aucun produit trouvé sur cette page.",
      });
    }

    const count = await replaceProducts(products);

    return NextResponse.json({ success: true, count });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: err.message || "Erreur lors du scraping" },
      { status: 500 }
    );
  }
}