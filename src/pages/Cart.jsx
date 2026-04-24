import {
  increaseQty,
  decreaseQty,
  removeItem,
} from "../redux/cartSlice";

import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Cart() {
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="px-6 md:px-12 py-10 min-h-screen">
      <h1 className="text-5xl font-black mb-10">
        Your Cart 🛒
      </h1>

      {items.length === 0 && (
        <p className="text-xl text-gray-500">
          Cart is empty.
        </p>
      )}

      <div className="space-y-5">
        {items.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-3xl shadow-lg p-5 flex flex-col md:flex-row gap-5 items-center"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-28 h-28 rounded-2xl object-cover"
            />

            <div className="flex-1">
              <h2 className="text-2xl font-bold">
                {item.name}
              </h2>

              <p className="text-pink-600 font-bold mt-2">
                ₹{item.price}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  dispatch(decreaseQty(item._id))
                }
                className="px-4 py-2 bg-gray-200 rounded-full"
              >
                -
              </button>

              <span className="font-bold text-lg">
                {item.qty}
              </span>

              <button
                onClick={() =>
                  dispatch(increaseQty(item._id))
                }
                className="px-4 py-2 bg-gray-200 rounded-full"
              >
                +
              </button>
            </div>

            <button
              onClick={() =>
                dispatch(removeItem(item._id))
              }
              className="text-red-500 font-bold"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {items.length > 0 && (
        <div className="mt-12 bg-white rounded-3xl p-8 shadow-xl">
          <h2 className="text-4xl font-black">
            Total: ₹{total}
          </h2>

          <Link
            to="/checkout"
            className="inline-block mt-6 bg-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg"
          >
            Proceed to Checkout
          </Link>
        </div>
      )}
    </div>
  );
}