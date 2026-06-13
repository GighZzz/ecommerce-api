const mongoose = require("mongoose");

const warehouseSchema = new mongoose.Schema({
  warehouseId: { type: String, required: true },
  quantity: { type: Number, required: true, default: 0 }
});

const productSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    warehouses: [warehouseSchema],
    specifications: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

productSchema.virtual("totalQuantity").get(function () {
  return this.warehouses.reduce((sum, w) => sum + w.quantity, 0);
});

productSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Product", productSchema);
