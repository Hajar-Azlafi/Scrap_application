export default function ProductCard({ product }) {
  const enStock = product.stock === "En stock";

  return (
    <div className="group bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
      <div className="relative overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span
          className={`absolute top-2 right-2 text-xs font-medium px-2.5 py-1 rounded-full ${
            enStock ? "bg-emerald-500/90 text-white" : "bg-red-500/90 text-white"
          }`}
        >
          {product.stock}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 min-h-[2.5rem]">
          {product.title}
        </h3>
        <p className="text-lg font-bold text-indigo-600 mt-2">{product.price}</p>

        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-3 text-sm font-medium text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
        >
          Voir le produit
          <span className="group-hover:translate-x-0.5 transition-transform">→</span>
        </a>
      </div>
    </div>
  );
}