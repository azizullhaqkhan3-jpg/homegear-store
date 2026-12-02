import { categoriesData } from "./CategoriesData";
import { ArrowUpRight } from "lucide-react";

function Categories({ onSelectCategory }) {
  return (
    <section id="categories" className="bg-white px-4 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <span className="font-bold uppercase tracking-widest text-fuchsia-600">
            Explore Our Collection
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Shop By Category
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-500">
            Find your favorite beauty and personal care products in our collections.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {categoriesData.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory?.(category.name)}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:border-fuchsia-200 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={category.image}
                  alt={`${category.name} products`}
                  className="h-36 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-44"
                />
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900">
                    {category.name}
                  </h3>

                  <ArrowUpRight
                    size={18}
                    className="text-fuchsia-600 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  {category.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;