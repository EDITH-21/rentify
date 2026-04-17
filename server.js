const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const cors = require("cors");
require("dotenv").config();

const User = require("./models/User");
const Item = require("./models/Item");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");
    
    // Seed admin user if not exists
    const adminUsername = "Shivam@21";
    const adminExists = await User.findOne({ username: adminUsername });
    if (!adminExists) {
      const adminHash = await bcrypt.hash("Shivam@123", 10);
      await User.create({
        username: adminUsername,
        first: "Admin",
        last: "Shivam",
        email: "admin@rentify.com",
        password: adminHash,
        role: "admin"
      });
      console.log("Admin user seeded:", adminUsername);
    }
  });

app.post("/register", async (req,res)=>{
  console.log("REGISTER BODY:", req.body);

  const { first,last,email,phone,address,password } = req.body;

  if(!email || !password){
    return res.send("invalid-data");
  }

  if(await User.findOne({email}))
    return res.send("exists");

  const hash = await bcrypt.hash(password,10);

  await User.create({
    first,last,email,phone,address,password:hash
  });

  res.send("success");
});

app.post("/login", async (req,res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt:', email); // DEBUG

    const user = await User.findOne({email});
    if(!user) {
      console.log('User not found:', email);
      return res.send("invalid");
    }

    const ok = await bcrypt.compare(password, user.password);
    console.log('Password match:', ok); // DEBUG
    if(!ok) return res.send("invalid");

    res.send("success");
  } catch (err) {
    console.error('Login error:', err);
    res.send("invalid");
  }
});

// NEW: Admin login with username/password
app.post("/adminLogin", async (req,res)=>{
  const { username, password } = req.body;
  
  if(username !== "Shivam@21" || password !== "Shivam@123") {
    return res.json({ success: false, error: "Invalid credentials" });
  }
  
  const admin = await User.findOne({ username });
  if(!admin || admin.role !== 'admin') {
    return res.json({ success: false, error: "Admin not found" });
  }
  
  res.json({ success: true, role: 'admin', username: admin.username });
});

// ADMIN ROUTES - Users management
app.get("/getAllUsers", async (req, res) => {
  const users = await User.find({}, '-password'); // exclude password
  res.json(users);
});

app.delete("/deleteUser/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// ADMIN ROUTES - Items management  
app.get("/getAllItems", async (req, res) => {
  const items = await Item.find({ status: { $in: ['approved', 'available'] } }).sort({ createdAt: -1 });
  res.json(items);
});

app.get("/pendingItems", async (req, res) => {
  const items = await Item.find({ status: 'pending' }).sort({ createdAt: -1 });
  res.json(items);
});

app.delete("/deleteItem/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.put("/updateItem/:id", async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, item });
});

// User routes (existing)
app.get("/getUser", async (req, res) => {
  const { email } = req.query;
  const user = await User.findOne({ email });
  if (!user) return res.json({});
  res.json(user);
});

app.post("/addItemPending", async (req, res) => {
  try {
    const item = new Item({
      ...req.body,
      status: 'pending'
    });
    await item.save();
    res.json({ success: true, item });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/userItems", async (req, res) => {
  const { email } = req.query;
  const items = await Item.find({ ownerEmail: email });
  res.json(items);
});

app.get("/allItems", async (req, res) => {
  const items = await Item.find({ status: "available" }).sort({ createdAt: -1 });
  res.json(items);
});

app.put("/updateItem/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  await Item.findByIdAndUpdate(id, { status });
  res.json({ success: true });
});

app.listen(3000,()=>console.log("Server on 3000"));
