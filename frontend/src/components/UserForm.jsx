import React, { useState, useEffect } from "react";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;
console.log("API_URL from env:", API_URL);

const UserForm = () => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    roll: "",
    subject: "",
    address: "",
    email: ""
  });
  const [editId, setEditId] = useState(null);

  // Load all students
  const loadStudents = async () => {
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // Input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add / Update student
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, formData);
        setEditId(null);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({ name: "", roll: "", subject: "", address: "", email: "" });
      loadStudents();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      roll: student.roll,
      subject: student.subject,
      address: student.address,
      email: student.email
    });
    setEditId(student._id);
  };

  // Delete student
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      loadStudents();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white-200 min-h-screen">
      

      <h2 className="text-2xl font-bold mb-2 text-center">Student Note Taking CRUD App</h2>

      <form className="bg-green-100 p-0 rounded shadow mb-6 grid gap-2" onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="border p-0 rounded" required />
        <input name="roll" placeholder="Roll" value={formData.roll} onChange={handleChange} className="border p-0 rounded" required />
        <input name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} className="border p-0 rounded" />
        <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} className="border p-0 rounded" />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="border p-0 rounded" />
        <button type="submit" className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600">{editId ? "Update" : "Add"}</button>
      </form>

      <ul className="space-y-2">
        {students.map((s) => (
          <li key={s._id} className="flex justify-between items-center border p-3 rounded shadow">
            <div>
              <strong>{s.name}</strong> | {s.roll} | {s.subject} | {s.address} | {s.email}
            </div>
            <div className="space-x-3 space-y-2">
              <button className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500" onClick={() => handleEdit(s)}>Edit</button>
              <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600" onClick={() => handleDelete(s._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserForm;