import React from "react";
import ProductCard from "./ProductCard";
import { useState, useEffect } from "react";

const Products = ({ handleAddToCart, t, isCartFull }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [rate, setRate] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [view, setView] = useState("grid");
  const [sort,setSort] = useState("default");

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory = category === "all" || product.category === category;

    const matchRate = rate === "all" || product.rating.rate >= rate;

    const matchMinPrice = minPrice === "" || product.price >= Number(minPrice);

    const matchMaxPrice = maxPrice === "" || product.price <= Number(maxPrice);

    return (
      matchSearch &&
      matchCategory &&
      matchRate &&
      matchMinPrice &&
      matchMaxPrice
    );
  });

  if (loading) {
    return <p>{t.products.loading}</p>;
  }

  if (error) {
    return (
      <p>
        {t.products.error} {error}
      </p>
    );
  }


  const sortedProducts  = [...filteredProducts].sort((a, b) => {
    if(sort==="price-low"){
      return a.price - b.price;
    }
    if(sort==="price-high"){
      return b.price - a.price;
    }
    if(sort==="top-rated"){
      return b.rating.rate - a.rating.rate;
    }
    return 0;ffc 
  });

  return (
    <section id="products" className="py-10 px-8">
      {isCartFull && (
        <p className="text-center text-red-600 font-semibold mb-6">
          {t.products.cartFull}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-6xl mx-auto py-10">
        <aside className="lg:col-span-1 min-w-0 h-fit rounded-xl px-4 py-4 bg-cream-100 lg:sticky lg:top-18">
          <h4 className="mb-4 font-semibold text-forest text-xl">
            {t.products.filters}
          </h4>
          <div>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-forest/50 outline-none my-2 rounded-xl focus:border-forest/90 px-3 py-1 w-[140px] text-sm"
              placeholder={t.products.search}
            />
          </div>
          <div className="py-2">
            <h4 className="mb-4 font-semibold text-forest">
              {t.products.category}
            </h4>
            <div className="flex flex-cols items-center gap-2">
              <label
                htmlFor="all"
                className="flex gap-2 justify-center text-sm text-forest/80 cursor-pointer"
              >
                <input
                  type="checkbox"
                  id="all"
                  checked={category === "all"}
                  onChange={() => setCategory("all")}
                />
                {t.products.allCategories}
              </label>
            </div>
            <div className="flex flex-cols items-center gap-2">
              <label
                htmlFor="men's clothing"
                className="flex gap-2 justify-center text-sm text-forest/80 cursor-pointer"
              >
                <input
                  type="checkbox"
                  id="men's clothing"
                  checked={category === "men's clothing"}
                  onChange={() =>
                    setCategory(
                      category === "men's clothing" ? "all" : "men's clothing",
                    )
                  }
                />
                {t.products.men}
              </label>
            </div>
            <div className="flex items-center gap-2">
              <label
                htmlFor="women's clothing"
                className="flex gap-2 justify-center text-sm text-forest/80 cursor-pointer"
              >
                <input
                  type="checkbox"
                  id="women's clothing"
                  checked={category === "women's clothing"}
                  onChange={() =>
                    setCategory(
                      category === "women's clothing"
                        ? "all"
                        : "women's clothing",
                    )
                  }
                />
                {t.products.women}
              </label>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="jewelery"
                className="flex gap-2 justify-center text-sm text-forest/80 cursor-pointer"
              >
                <input
                  type="checkbox"
                  id="jewelery"
                  checked={category === "jewelery"}
                  onChange={() =>
                    setCategory(category === "jewelery" ? "all" : "jewelery")
                  }
                />
                {t.products.jewelry}
              </label>
            </div>
            <div className="flex items-center gap-2">
              <label
                htmlFor="electronics"
                className="flex gap-2 justify-center text-sm text-forest/80 cursor-pointer"
              >
                <input
                  type="checkbox"
                  id="electronics"
                  checked={category === "electronics"}
                  onChange={() =>
                    setCategory(
                      category === "electronics" ? "all" : "electronics",
                    )
                  }
                />
                {t.products.electronics}
              </label>
            </div>
          </div>
          <div className="py-2 ">
            <h4 className="mb-4 font-semibold text-forest">
              {t.products.priceRange}
            </h4>
            <div className="flex  sm:flex-row gap-2 items-center">
              <input
                type="search"
                className="border border-forest/50 outline-none my-2 rounded-xl focus:border-forest/90 px-3 py-1 w-[70px] text-sm w-[30px]"
                placeholder={t.products.min}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <span className="mx-2 text-main/50 shrink-0">-</span>
              <input
                type="number"
                className="border border-forest/50 outline-none my-2 rounded-xl focus:border-forest/90 px-3 py-1 w-[70px] text-sm"
                placeholder={t.products.max}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="py-2">
            <h4 className="mb-4 font-semibold text-forest text-lg">
              {t.products.rating}
            </h4>
            <div>
              {[4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex flex-col">
                  <div>
                    <label
                      htmlFor={`rating-${rating}`}
                      className="flex gap-2  text-sm text-forest/80 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        id={`rating-${rating}`}
                        checked={rate === rating}
                        onChange={() =>
                          setRate(rate === rating ? "all" : rating)
                        }
                      />
                      {rating} {t.products.starsAbove}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-3 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-10 mb-6">
            <p className="text-xl font-semibold text-forest tracking-tight">
              {t.products.showing} {filteredProducts.length}{" "}
              {t.products.products}
            </p>

            <div className="flex items-center gap-2">
              <label className="text-sm text-forest/90 ">
                {t.products.sortBy}
              </label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="text-sm outline-none px-2 py-2 border border-forest/30 text-forest/90 rounded-lg focus:border-forest w-[90px] min-w-0"
              >
                <option value="default">{t.products.default}</option>
                <option value="price-low">{t.products.priceLow}</option>
                <option value="price-high">{t.products.priceHigh}</option>
                <option value="top-rated">{t.products.topRated}</option>
              </select>
            </div>

            <div className="flex items-center gap-4">
              <button
                className="bg-forest/90 text-cream rounded-full px-3 py-2 text-sm font-semibold cursor-pointer bg-forest/100  transition-colors duration 300"
                onClick={() => setView("grid")}
              >
                {t.products.grid}
              </button>
              <button
                className="bg-forest/80 text-cream rounded-full px-3 py-2 text-sm font-semibold cursor-pointer hover:bg-forest/100  transition-colors duration 300"
                onClick={() => setView("list")}
              >
                {t.products.list}
              </button>
            </div>
          </div>

          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                handleAddToCart={handleAddToCart}
                t={t}
                isCartFull={isCartFull}
                view={view}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
