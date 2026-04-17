const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  location: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  ownerEmail: { type: String, required: true },
status: { type: String, default: 'pending', enum: ['pending', 'approved', 'rejected', 'available', 'rented', 'maintenance'] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Item", ItemSchema);

