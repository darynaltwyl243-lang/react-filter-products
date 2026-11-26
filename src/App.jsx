import { useState, useEffect } from "react";

const App = () => {
  const [products, setProducts] = useState([]);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      });
  }, [min, max]);

  const filteredProducts = products.filter((product) => {
    return (
      (min === "" || product.price >= Number(min)) &&
      (max === "" || product.price <= Number(max))
    );
  });

  return (
    <div className="max-w-7xl mx-auto p-8 py-12 text-center">
      <h1 className="font-bold text-xl py-8">My Products</h1>

      <div className="flex justify-between gap-4 items-center py-8 max-w-lg mx-auto">
        <div>
          <label htmlFor="min" className="flex">
            Min Price:
          </label>
          <input
            name="min"
            value={min}
            type="number"
            className="block mt-3 w-35 px-2 py-1 border border-gray-400"
            onChange={(e) => setMin(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="max" className="flex">
            Max Price:
          </label>
          <input
            name="max"
            value={max}
            type="number"
            className="block mt-3 w-35 px-2 py-1 border border-gray-400"
            onChange={(e) => setMax(e.target.value)}
          />
        </div>
      </div>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-gray-200 rounded-2xl hover:shadow-xl transition-all duration-200"
          >
            <div className="h-50 md:h-60 rounded p-4 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-5 md:px-6 px-8">
              <h3 className="font-semibold text-gray-800 min-h-12">
                {product.title}
              </h3>

              <div className="flex items-center justify-between mt-5">
                <p className="text-xl font-bold text-gray-900">
                  ${product.price}
                </p>

                <span className="text-sm text-yellow-600">
                  {product.rating.rate}
                </span>
              </div>

              <button className="w-full mt-5 bg-gray-900 text-white py-3 rounded-xl hover:bg-gray-700 transition">
                View Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
