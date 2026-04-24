import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();

  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);

  const [weight, setWeight] = useState("1 Kg");
  const [flavor, setFlavor] = useState("Chocolate");
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://sweet-slice-backend.onrender.com/api/cakes")
      .then((res) => res.json())
      .then((data) => {
        const foundCake = data.find(
          (item) => item._id === id
        );

        setCake(foundCake);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="px-4 md:px-12 py-12 text-2xl font-bold">
        Loading...
      </div>
    );
  }

  if (!cake) {
    return (
      <div className="px-4 md:px-12 py-12">
        <h1 className="text-3xl font-black">
          Product not found
        </h1>

        <Link
          to="/"
          className="inline-block mt-5 text-pink-600 font-bold"
        >
          ← Back Home
        </Link>
      </div>
    );
  }

  const text = encodeURIComponent(
`Hello Sweet Slice, I want to order:

Cake: ${cake.name}
Price: ₹${cake.price}
Weight: ${weight}
Flavor: ${flavor}
Message: ${message}`
  );

  return (
    <div className="bg-[#fff8fb] min-h-screen px-4 md:px-12 py-8 md:py-12">
      <Link
        to="/"
        className="text-pink-600 font-bold"
      >
        ← Back to Home
      </Link>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 mt-6">
        {/* Image */}
        <div>
          <img
            src={cake.img}
            alt={cake.name}
            className="w-full h-[280px] sm:h-[420px] md:h-[520px] object-cover rounded-3xl shadow-xl"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">
            {cake.name}
          </h1>

          <p className="mt-4 text-gray-600 text-base md:text-lg">
            {cake.description}
          </p>

          <p className="mt-5 text-pink-600 text-3xl font-black">
            ₹{cake.price}
          </p>

          {/* Options */}
          <div className="mt-7 space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-600">
                Select Weight
              </label>

              <select
                value={weight}
                onChange={(e) =>
                  setWeight(e.target.value)
                }
                className="w-full mt-2 border rounded-2xl p-4 bg-white"
              >
                <option>500 gm</option>
                <option>1 Kg</option>
                <option>2 Kg</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600">
                Select Flavor
              </label>

              <select
                value={flavor}
                onChange={(e) =>
                  setFlavor(e.target.value)
                }
                className="w-full mt-2 border rounded-2xl p-4 bg-white"
              >
                <option>Chocolate</option>
                <option>Vanilla</option>
                <option>Butterscotch</option>
                <option>Red Velvet</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600">
                Cake Message
              </label>

              <input
                type="text"
                placeholder="Happy Birthday..."
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                className="w-full mt-2 border rounded-2xl p-4 bg-white"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => dispatch(addToCart(cake))}
              className="bg-pink-600 text-white px-8 py-4 rounded-full font-bold hover:bg-pink-700 transition"
            >
              Add To Cart
            </button>

            <a
              href={`https://wa.me/916391036744?text=${text}`}
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-full font-bold text-center hover:bg-green-600 transition"
            >
              Order WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}