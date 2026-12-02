import { useState } from "react";

import {
  ShoppingBag,
  Menu,
  X,
  Search,
  Heart,
  Sun,
  Moon,
} from "lucide-react";

import { headerData } from "./HeaderData";
import { useTheme } from "../../context/ThemeContext";

function Header({ cartCount = 0, onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-extrabold text-fuchsia-600"
        >
          {headerData.logo}
          <span className="text-purple-600">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {headerData.navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-medium text-gray-700 transition hover:text-fuchsia-600"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Search */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Toggle search"
            className="rounded-full p-2 text-gray-700 transition hover:bg-fuchsia-100 hover:text-fuchsia-600"
          >
            <Search size={21} />
          </button>

          {/* Favorites */}
          <button
            aria-label="Favorites"
            className="hidden rounded-full p-2 text-gray-700 transition hover:bg-pink-100 hover:text-pink-600 sm:block"
          >
            <Heart size={21} />
          </button>

          {/* Dark / Light Mode */}
          <button
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              theme === "dark"
                ? "Light Mode"
                : "Dark Mode"
            }
            className="rounded-full border border-gray-200 bg-gray-100 p-2.5 text-gray-700 transition hover:bg-fuchsia-100 hover:text-fuchsia-600 dark:border-gray-700 dark:bg-gray-800 dark:text-yellow-300 dark:hover:bg-gray-700"
          >
            {theme === "dark" ? (
              <Sun size={21} />
            ) : (
              <Moon size={21} />
            )}
          </button>

          {/* Cart */}
          <button
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 p-3 text-white shadow-md transition hover:scale-105"
          >
            <ShoppingBag size={21} />

            <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-yellow-400 px-1 text-xs font-bold text-gray-900">
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            className="rounded-lg p-2 text-gray-700 md:hidden"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Search Input */}
      {searchOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-3">
          <input
            type="text"
            placeholder="Search beauty products..."
            onChange={(e) => onSearch?.(e.target.value)}
            className="mx-auto block w-full max-w-2xl rounded-full border border-fuchsia-200 bg-white px-5 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100"
          />
        </div>
      )}

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-gray-100 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {headerData.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-gray-700 transition hover:text-fuchsia-600"
              >
                {link.name}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;