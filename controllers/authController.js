import { client } from "../config/dbConfig.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const mydb = client.db("MyEcom");
const users = mydb.collection("Users");

// 🔑 Register new user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check if user exists
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return res.status(400).send("❌ User already exists");
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await users.insertOne({
      name,
      email,
      password: hashedPassword,
    });

    if (newUser.acknowledged) {
      res.status(201).send("✅ User registered successfully");
    } else {
      res.status(500).send("❌ Registration failed");
    }
  } catch (err) {
    res.status(500).send("❌ Error: " + err.message);
  }
};

// 🔑 Login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await users.findOne({ email });
    if (!user) return res.status(400).send("❌ User not found");

    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).send("❌ Invalid password");

    // create JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      "MY_SECRET_KEY", // replace with process.env.JWT_SECRET in production
      { expiresIn: "1h" }
    );

    res.json({ message: "✅ Login successful", token });
  } catch (err) {
    res.status(500).send("❌ Error: " + err.message);
  }
};

// 🔑 Get user profile (protected route)
export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id; // comes from middleware
    const user = await users.findOne({ _id: userId }, { projection: { password: 0 } });

    if (!user) return res.status(404).send("❌ User not found");

    res.json(user);
  } catch (err) {
    res.status(500).send("❌ Error: " + err.message);
  }
};
