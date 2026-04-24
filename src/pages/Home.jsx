import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "../redux/cartSlice";

export default function Home() {
  const [cakes, setCakes] = useState([]);
  const [toast, setToast] = useState("");
  const [activeId, setActiveId] = useState("");

  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://sweet-slice-backend.onrender.com/api/cakes")
      .then((res) => res.json())
      .then((data) => setCakes(data))
      .catch((err) => console.log(err));
  }, []);

  function handleAddToCart(cake) {
    dispatch(addToCart(cake));

    setActiveId(cake._id);
    setToast(`${cake.name} added to cart`);

    setTimeout(() => {
      setActiveId("");
    }, 300);

    setTimeout(() => {
      setToast("");
    }, 1800);
  }

  return (
    <div className="bg-[#fff8fb] min-h-screen">
      {/* Toast */}
      {toast && (
        <div className="fixed top-20 right-4 z-[100] bg-pink-600 text-white px-5 py-3 rounded-2xl shadow-2xl font-semibold animate-bounce">
          ✔ {toast}
        </div>
      )}

      {/* Hero */}
      <section className="px-4 md:px-12 py-8 md:py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-pink-500 font-bold">
              Premium Cake Studio
            </p>

            <h1 className="mt-4 text-4xl md:text-7xl font-black leading-tight text-gray-900">
              Luxury Cakes For Every Celebration 🎂
            </h1>

            <p className="mt-4 text-base md:text-lg text-gray-600 max-w-xl">
              Fresh handcrafted cakes made daily with premium ingredients,
              elegant design and same day delivery.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-4">
              <a
                href="#cakes"
                className="bg-pink-600 text-white px-7 py-3 rounded-full font-bold text-center hover:bg-pink-700 transition"
              >
                Shop Now
              </a>

              <Link
                to="/cart"
                className="border border-pink-600 text-pink-600 px-7 py-3 rounded-full font-bold text-center hover:bg-pink-50 transition"
              >
                View Cart
              </Link>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
              alt="Cake"
              className="w-full h-[260px] sm:h-[380px] md:h-[500px] object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Cakes */}
      <section
        id="cakes"
        className="px-4 md:px-12 pb-14"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900">
            Best Sellers
          </h2>

          <span className="text-sm text-gray-500">
            {cakes.length} Products
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cakes.map((cake) => (
            <div
              key={cake._id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300"
            >
              <Link to={`/cake/${cake._id}`}>
                <img
                  src={cake.img}
                  alt={cake.name}
                  className="w-full h-56 object-cover"
                />
              </Link>

              <div className="p-5">
                <Link to={`/cake/${cake._id}`}>
                  <h3 className="text-xl font-bold text-gray-900 hover:text-pink-600 transition">
                    {cake.name}
                  </h3>
                </Link>

                <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                  {cake.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="text-pink-600 text-xl font-black">
                    ₹{cake.price}
                  </span>

                  <button
                    onClick={() =>
                      handleAddToCart(cake)
                    }
                    className={`text-white px-4 py-2 rounded-full text-sm font-bold transition ${
                      activeId === cake._id
                        ? "bg-green-500 scale-110"
                        : "bg-pink-600 hover:bg-pink-700"
                    }`}
                  >
                    {activeId === cake._id
                      ? "Added ✓"
                      : "Add Cart"}
                  </button>
                </div>

                <Link
                  to={`/cake/${cake._id}`}
                  className="block mt-4 text-center border border-pink-600 text-pink-600 py-2 rounded-full font-semibold hover:bg-pink-50 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-sm text-gray-500">
        Sweet Slice © 2026 • Crafted with love
      </footer>
    </div>
  );
}