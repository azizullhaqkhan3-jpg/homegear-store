import { useState } from "react";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Categories from "./components/Categories/Categories";
import Products from "./components/Products/Products";
import Benefits from "./components/Benefits/Benefits";
import PromoBanner from "./components/PromoBanner/PromoBanner";
import Newsletter from "./components/Newsletter/Newsletter";
import Footer from "./components/Footer/Footer";

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Add product to cart
  const handleAddToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);
  };

  // Select category
  const handleSelectCategory = (category) => {
    setSelectedCategory(category);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-white">

      <Header
        cartCount={cart.length}
        onSearch={setSearchTerm}
      />

      <main>
        <Hero />

        <Categories
          onSelectCategory={handleSelectCategory}
        />

        <Products
          onAddToCart={handleAddToCart}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchTerm={searchTerm}
        />

        <Benefits />

        <PromoBanner />

        <Newsletter />
      </main>

      <Footer />

    </div>
  );
}

export default App;