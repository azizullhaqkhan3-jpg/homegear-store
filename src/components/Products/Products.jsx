import ProductCard from "../ProductCard/ProductCard";

import {
  productsData,
  productCategories,
  productsSectionData,
} from "./ProductsData";

function Products({
  onAddToCart,
  selectedCategory = "All",
  onCategoryChange,
  searchTerm = "",
}) {
  const filteredProducts = productsData.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="bg-gray-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <span className="font-bold uppercase tracking-widest text-fuchsia-600">
            {productsSectionData.subtitle}
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {productsSectionData.title}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-500">
            {productsSectionData.description}
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {productCategories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-fuchsia-100 hover:text-fuchsia-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white px-5 py-16 text-center">
            <p className="text-lg font-semibold text-gray-500">
              {productsSectionData.emptyMessage}
            </p>

            <button
              onClick={() => onCategoryChange("All")}
              className="mt-5 rounded-full bg-fuchsia-600 px-6 py-3 font-bold text-white transition hover:bg-fuchsia-700"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Products;