import { useEffect, useState } from "react";

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState("");

  const [cakes, setCakes] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    img: "",
    description: "",
  });

  /* Load Cakes */
  function fetchCakes() {
    fetch("https://sweet-slice-backend.onrender.com/api/cakes")
      .then((res) => res.json())
      .then((data) => setCakes(data))
      .catch((err) => console.log(err));
  }

  useEffect(() => {
    if (loggedIn) {
      fetchCakes();
    }
  }, [loggedIn]);

  /* Login */
  function login() {
    if (password === "admin123") {
      setLoggedIn(true);
    } else {
      alert("Wrong Password");
    }
  }

  /* Add Cake */
  function addCake() {
    if (
      !form.name ||
      !form.price ||
      !form.img ||
      !form.description
    ) {
      alert("Fill all fields");
      return;
    }

    fetch("https://sweet-slice-backend.onrender.com/api/cakes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then(() => {
        fetchCakes();

        setForm({
          name: "",
          price: "",
          img: "",
          description: "",
        });
      });
  }

  /* Delete Cake */
  function deleteCake(id) {
    fetch(`https://sweet-slice-backend.onrender.com/api/cakes/${id}`, {
      method: "DELETE",
    }).then(() => fetchCakes());
  }

  /* Login Screen */
  if (!loggedIn) {
    return (
      <div className="max-w-md mx-auto mt-24 bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-4xl font-black mb-6 text-center">
          Admin Login
        </h1>

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full border p-4 rounded-2xl"
        />

        <button
          onClick={login}
          className="w-full mt-5 bg-pink-600 text-white py-4 rounded-full font-bold"
        >
          Login
        </button>
      </div>
    );
  }

  /* Dashboard */
  return (
    <div className="px-6 md:px-12 py-10">
      <h1 className="text-5xl font-black mb-10">
        Admin Dashboard
      </h1>

      {/* Add Product */}
      <div className="bg-white rounded-3xl shadow-xl p-8">
        <h2 className="text-3xl font-bold mb-6">
          Add New Cake
        </h2>

        <div className="grid gap-4">
          <input
            placeholder="Cake Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            placeholder="Price"
            value={form.price}
            onChange={(e) =>
              setForm({
                ...form,
                price: e.target.value,
              })
            }
            className="border p-4 rounded-2xl"
          />

          <input
            placeholder="Image URL"
            value={form.img}
            onChange={(e) =>
              setForm({
                ...form,
                img: e.target.value,
              })
            }
            className="border p-4 rounded-2xl"
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
            className="border p-4 rounded-2xl"
          />

          <button
            onClick={addCake}
            className="bg-pink-600 text-white py-4 rounded-full font-bold"
          >
            Add Cake
          </button>
        </div>
      </div>

      {/* Product List */}
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {cakes.map((cake) => (
          <div
            key={cake._id}
            className="bg-white rounded-3xl shadow-lg overflow-hidden"
          >
            <img
              src={cake.img}
              alt={cake.name}
              className="h-60 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="text-2xl font-bold">
                {cake.name}
              </h2>

              <p className="text-gray-500 mt-2">
                {cake.description}
              </p>

              <p className="text-pink-600 font-black text-xl mt-3">
                ₹{cake.price}
              </p>

              <button
                onClick={() =>
                  deleteCake(cake._id)
                }
                className="mt-5 w-full bg-red-500 text-white py-3 rounded-full font-bold"
              >
                Delete Cake
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}