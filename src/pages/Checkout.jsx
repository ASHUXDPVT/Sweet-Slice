import { useState } from "react";
import { useSelector } from "react-redux";

export default function Checkout() {
  const items = useSelector((state) => state.cart.items);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const orderText = encodeURIComponent(
`Hello Sweet Slice, I want to place an order:

Name: ${form.name}
Phone: ${form.phone}
Address: ${form.address}

Items:
${items
  .map(
    (item) =>
      `${item.name} x${item.qty} = ₹${item.price * item.qty}`
  )
  .join("\n")}

Total: ₹${total}
Payment: Cash on Delivery`
  );

  function placeOrder() {
    if (
      !form.name ||
      !form.phone ||
      !form.address
    ) {
      alert("Please fill all details");
      return;
    }

    if (items.length === 0) {
      alert("Cart is empty");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        window.open(
          `https://wa.me/916391036744?text=${orderText}`,
          "_blank"
        );
      }, 1300);

      setTimeout(() => {
        setSuccess(false);

        setForm({
          name: "",
          phone: "",
          address: "",
        });
      }, 2200);
    }, 1000);
  }

  return (
    <div className="bg-[#fff8fb] px-4 md:px-12 py-8 min-h-screen relative">
      {/* Success Popup */}
      {success && (
        <div className="fixed inset-0 bg-black/40 z-[100] flex items-center justify-center px-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center scale-100 animate-bounce">
            <div className="text-6xl mb-4">
              🎉
            </div>

            <h2 className="text-3xl font-black">
              Order Placed!
            </h2>

            <p className="mt-3 text-gray-600">
              Opening WhatsApp...
            </p>

            <div className="mt-5 text-4xl">
              🎂✨🎊
            </div>
          </div>
        </div>
      )}

      <h1 className="text-4xl md:text-5xl font-black mb-8">
        Checkout 💳
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Delivery Details
          </h2>

          <div className="space-y-4">
            <input
              placeholder="Full Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              className="w-full border p-4 rounded-2xl"
            />

            <input
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value,
                })
              }
              className="w-full border p-4 rounded-2xl"
            />

            <textarea
              rows="4"
              placeholder="Full Address"
              value={form.address}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: e.target.value,
                })
              }
              className="w-full border p-4 rounded-2xl"
            />

            <div className="border rounded-2xl p-4 bg-gray-50 font-semibold">
              Payment: Cash on Delivery
            </div>

            <button
              onClick={placeOrder}
              disabled={loading}
              className={`w-full py-4 rounded-full text-white font-bold text-lg transition ${
                loading
                  ? "bg-gray-400"
                  : "bg-green-500 hover:bg-green-600"
              }`}
            >
              {loading
                ? "Placing Order..."
                : "Place Order"}
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Order Summary
          </h2>

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex justify-between border-b pb-3 gap-4"
              >
                <span>
                  {item.name} x{item.qty}
                </span>

                <span className="font-semibold">
                  ₹{item.price * item.qty}
                </span>
              </div>
            ))}
          </div>

          <h3 className="text-3xl md:text-4xl font-black mt-8 text-pink-600">
            Total: ₹{total}
          </h3>
        </div>
      </div>
    </div>
  );
}