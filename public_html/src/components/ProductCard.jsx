import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { formatCurrency, productStartingPrice } from "../utils/currency";

const ProductCard = ({ product }) => (
  <article className="group overflow-hidden rounded-3xl border border-white/10 bg-gray-900/80 shadow-xl transition hover:-translate-y-1 hover:border-amber-400/40">
    <Link to={`/produtos/${product.slug}`} className="block">
      <div className="aspect-[4/5] overflow-hidden bg-gradient-to-br from-gray-800 to-black p-5">
        <img
          src={product.imagemUrl}
          alt={product.nome}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-5">
        <div className="flex flex-wrap gap-2">
          {product.categorias.map((category) => (
            <span key={category} className="rounded-full bg-amber-400/10 px-2.5 py-1 text-xs text-amber-300">
              {category}
            </span>
          ))}
        </div>
        <h3 className="min-h-14 text-lg font-semibold text-white">{product.nome}</h3>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">
            a partir de <strong className="block text-lg text-amber-400">{formatCurrency(productStartingPrice(product))}</strong>
          </p>
          <span className="rounded-full bg-amber-400 p-3 text-black transition group-hover:scale-110" aria-hidden="true">
            <ShoppingBag size={18} />
          </span>
        </div>
      </div>
    </Link>
  </article>
);

export default ProductCard;
