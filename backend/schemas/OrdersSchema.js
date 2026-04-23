const { Schema } = require("mongoose");

const OrdersSchema = new Schema({
  name: String,
  qty: Number,
  price: Number,
  mode: String,
  product: {
    type: String,
    default: "CNC",
  },
  status: {
    type: String,
    enum: ["EXECUTED", "REJECTED"],
    default: "EXECUTED",
  },
  reason: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = { OrdersSchema };