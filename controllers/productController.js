import express from "express";
import { client } from "../config/dbConfig.js";
import { ObjectId } from "mongodb";

const mydb = client.db("MyEcom");
const products = mydb.collection("Products");

// ✅ Add product
export const addProduct = async (req, res) => {
  try {
    const newProduct = await products.insertOne({
      title: req.body.title,
      desc: req.body.desc,
      price: req.body.price,
      catagory: req.body.catagory,
      stock: req.body.stock,
    });

    if (newProduct.acknowledged) {
      return res.send("✅ Product added successfully");
    } else {
      return res.status(500).send("❌ Something went wrong");
    }
  } catch (err) {
    res.status(500).send("❌ Error: " + err.message);
  }
};

// ✅ Get product by ID
export const getProduct = async (req, res) => {
  try {
    const productId = new ObjectId(req.params.id);
    const product = await products.findOne({ _id: productId });

    if (product) {
      res.json(product); // send as JSON
    } else {
      res.status(404).send("❌ Product not found");
    }
  } catch (err) {
    res.status(500).send("❌ Error: " + err.message);
  }
};

// ✅ Update product
export const updateProduct = async (req, res) => {
  try {
    const productId = new ObjectId(req.params.id);
    const updated = await products.updateOne(
      { _id: productId },
      { $set: req.body } // updates only the provided fields
    );

    if (updated.modifiedCount > 0) {
      res.send("✅ Product updated successfully");
    } else {
      res.status(404).send("❌ Product not found or no changes made");
    }
  } catch (err) {
    res.status(500).send("❌ Error: " + err.message);
  }
};

// ✅ Delete product
export const deleteProduct = async (req, res) => {
  try {
    const productId = new ObjectId(req.params.id);
    const deleted = await products.deleteOne({ _id: productId });

    if (deleted.deletedCount > 0) {
      res.send("✅ Product deleted successfully");
    } else {
      res.status(404).send("❌ Product not found");
    }
  } catch (err) {
    res.status(500).send("❌ Error: " + err.message);
  }
};

// ✅ Simple greetings
export const grettings = (req, res) => {
  res.send("👋 Welcome to express JS");
};
