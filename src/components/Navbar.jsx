import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const items = useSelector((state) => state.cart.items);

  const totalQty = items.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-pink-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl md:text-3xl font-black text-pink-600"
        >
          Sweet Slice
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-semibold text-gray-700">
          <Link
            to="/"
            className="hover:text-pink-600 transition"
          >
            Home
          </Link>

          <a
            href="#cakes"
            className="hover:text-pink-600 transition"
          >
            Cakes
          </a>

          <Link
            to="/cart"
            className="relative bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700 transition"
          >
            Cart

            {totalQty > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[20px] h-[20px] rounded-full bg-black text-white text-[11px] flex items-center justify-center">
                {totalQty}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Right */}
        <div className="md:hidden flex items-center gap-4">
          <Link
            to="/cart"
            className="relative text-2xl"
          >
            🛒

            {totalQty > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[18px] h-[18px] rounded-full bg-pink-600 text-white text-[10px] flex items-center justify-center">
                {totalQty}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl text-pink-600"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-pink-100 px-4 pb-4">
          <div className="flex flex-col gap-2 font-semibold text-gray-700">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-xl hover:bg-pink-50"
            >
              Home
            </Link>

            <a
              href="#cakes"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-xl hover:bg-pink-50"
            >
              Cakes
            </a>

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-xl hover:bg-pink-50"
            >
              Cart ({totalQty})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}