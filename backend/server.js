const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Cake = require("./models/Cake");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

app.get("/", (req, res) => {
  res.send("Sweet Slice Backend Running 🚀");
});

app.get("/api/cakes", async (req, res) => {
  try {
    const cakes = await Cake.find();
    console.log("Fetched Cakes:", cakes.length);
    res.json(cakes);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

app.post("/api/cakes", async (req, res) => {
  try {
    const newCake = new Cake(req.body);
    const savedCake = await newCake.save();
    res.status(201).json(savedCake);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete("/api/cakes/:id", async (req, res) => {
  try {
    await Cake.findByIdAndDelete(req.params.id);
    res.json({ message: "Cake Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});