import React from "react";
import { Star } from "lucide-react";
import { ShoppingCart } from "lucide-react";

const ProductCard = ({ product, handleAddToCart, t, isCartFull, view }) => {
  return (
    <div
      className={`rounded-lg bg-cream-100 border border-forest/20 overflow-hidden ${
        view === "list" ? "flex flex-row items-center" : ""
      }`}
    >
      <div
        className={`p-4 ${
          view === "list" ? "w-40 h-40 shrink-0" : "md:h-48 h-40"
        }`}
      >
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
        />
      </div>
      <div
        className={`flex-1 min-w-0 ${view === "list" ? "p-4" : "p-12 md:p-4"}`}
      >
        <p className="md:text-sm text-copper mb-3 text-lg capitalize">
          {product.category}
        </p>
        <h3
          className={`text-sm font-semibold text-forest line-clamp-2 ${view === "list" ? "h-auto" : "h-20"}`}
        >
          {product.title}
        </h3>

        <div className="flex justify-between items-center">
          <p className="text-lg font-semibold text-forest/60 mt-3">
            ${product.price}
          </p>
          <div className="flex gap-2 items-center mt-4">
            <Star size={14} className="fill-copper text-copper" />
            <span>{product.rating.rate}</span>
          </div>
        </div>
        <button
          disabled={isCartFull}
          className={`bg-forest/90 text-cream rounded-full px-6 py-2 text-sm font-bold mt-6 flex mx-auto items-center justify-center gap-2
          ${
            isCartFull
              ? "opacity-40 cursor-not-allowed"
              : "cursor-pointer hover:bg-forest transition-colors duration-300"
          }`}
          onClick={() => handleAddToCart(product)}
        >
          <ShoppingCart size={18} />
          {isCartFull ? t.products.cartFull : t.products.addToCart}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
