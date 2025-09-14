// server/server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { ObjectId } = require("mongodb");
const { connectDB, getCollection } = require("./db");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Connect DB first
connectDB();

// Get all students
app.get("/students", async (req, res) => {
  const students = await getCollection().find({}).toArray();
  res.json(students);
});

// Add student
app.post("/students", async (req, res) => {
  const student = req.body;
  const result = await getCollection().insertOne(student);
  res.json({ message: "Student added", id: result.insertedId });
});

// Update student
app.put("/students/:id", async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  const result = await getCollection().updateOne(
    { _id: new ObjectId(id) },
    { $set: updatedData }
  );
  res.json({ message: "Student updated", modifiedCount: result.modifiedCount });
});

// Delete student
app.delete("/students/:id", async (req, res) => {
  const { id } = req.params;
  const result = await getCollection().deleteOne({ _id: new ObjectId(id) });
  res.json({ message: "Student deleted", deletedCount: result.deletedCount });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

