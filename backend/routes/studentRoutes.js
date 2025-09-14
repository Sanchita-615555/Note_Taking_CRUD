
const express = require("express");
const router = express.Router();
const { ObjectId } = require("mongodb");
const { connectDB, getCollection } = require("../db"); // MongoDB connection import//

// Ensure DB connection//
connectDB();

// GET all students
router.get("/", async (req, res) => {
  try {
    const collection = getCollection();
    const students = await collection.find({}).toArray();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST - add student//
router.post("/", async (req, res) => {
  try {
    const { name, roll, subject, address, email } = req.body;
    if (!name || !roll) return res.status(400).json({ message: "Name & Roll required" });

    const collection = getCollection();
    const result = await collection.insertOne({ name, roll, subject, address, email, createdAt: new Date() });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT - update student//
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const collection = getCollection();
    const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: req.body });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE student//
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const collection = getCollection();
    const result = await collection.deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;