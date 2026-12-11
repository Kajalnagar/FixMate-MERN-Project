require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const email = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD || "";
    if (!email || password.length < 8) throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 8 characters in .env");
    const data = { name: process.env.ADMIN_NAME || "FixMate Admin", email, password: await bcrypt.hash(password, 12), role: "admin" };
    await User.findOneAndUpdate({ email }, data, { upsert: true, new: true, setDefaultsOnInsert: true });
    console.log(`Admin account ready: ${email}`);
  } catch (err) { console.error(err.message); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
