const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  first: String,
  last: String,
  email: { type: String, unique: true },
  username: { type: String, unique: true, sparse: true },
  phone: String,
  address: String,
  password: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
});

module.exports = mongoose.model("User", UserSchema);