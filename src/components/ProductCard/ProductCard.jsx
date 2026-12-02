import {
  ShoppingCart,
  Star,
  Heart,
} from "lucide-react";

import { productCardData } from "./ProductCardData";

function ProductCard({ product, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-60 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-fuchsia-600 px-3 py-1 text-xs font-bold text-white">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          aria-label="Add to favorites"
          className="absolute right-3 top-3 rounded-full bg-white p-2 text-gray-600 shadow-md transition hover:bg-pink-100 hover:text-pink-600"
        >
          <Heart size={18} />
        </button>
      </div>

      {/* Product Information */}
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-fuchsia-600">
          {product.category}
        </p>

        <h3 className="mt-2 min-h-12 font-bold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-1">
          <Star size={16} className="fill-yellow-400 text-yellow-400" />

          <span className="text-sm font-bold text-gray-700">
            {product.rating}
          </span>

          <span className="text-xs text-gray-400">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mt-4 flex items-center gap-2">
          <span className="text-xl font-extrabold text-fuchsia-700">
            {productCardData.currency}{product.price}
          </span>

          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              {productCardData.currency}{product.oldPrice}
            </span>
          )}
        </div>

        {/* Add To Cart */}
        <button
          type="button"
          onClick={() => onAddToCart?.(product)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-4 py-3 font-bold text-white transition hover:from-fuchsia-700 hover:to-purple-700 active:scale-95"
        >
          <ShoppingCart size={18} />
          {productCardData.addToCart}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;