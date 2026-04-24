const mongoose = require("mongoose");

const cakeSchema = new mongoose.Schema(
{
  name: String,
  price: Number,
  img: String,
  description: String
},
{
  timestamps: true
}
);

module.exports = mongoose.model("Cake", cakeSchema, "cakes");