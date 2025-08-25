import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "../styles/Services.css";
const API_BASE = "http://localhost:4000/services";
const Services = () => {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ title: "", price: "", time_req: "" });
  const [editingId, setEditingId] = useState(null);

  // Example provider_id, replace with actual user/provider logic
  const provider_id = 13;

  // Fetch all services
  const fetchServices = async () => {
    try {
      const res = await axios.get(API_BASE);
      setServices(res.data);
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };
  useEffect(() => {
    fetchServices();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update service
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, provider_id }; // add provider_id in payload

      if (editingId) {
        await axios.put(`${API_BASE}/${editingId}`, payload);
        setEditingId(null);
      } else {
        await axios.post(API_BASE, payload);
      }

      setForm({ title: "", price: "", time_req: "" });
      fetchServices();
    } catch (error) {
      console.error("Error saving service:", error);
    }
  };

  const handleEdit = (service) => {
    setForm({
      title: service.title,
      price: service.price,
      time_req: service.time_req,
    });
    setEditingId(service.id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/${id}`);
      fetchServices();
    } catch (error) {
      console.error("Error deleting service:", error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Manage Services</h1>

        {/* Add / Edit Service */}
        <form onSubmit={handleSubmit} className="space-y-3 mb-6">
          <input
            type="text"
            name="title"
            placeholder="Service Name"
            value={form.title}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price (₹)"
            value={form.price}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="text"
            name="time_req"
            placeholder="Time Required (e.g., 45 minutes)"
            value={form.time_req}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />

          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              {editingId ? "Update Service" : "Add Service"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({ title: "", price: "", time_req: "" }); // fixed 'name' to 'title'
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((svc) => (
            <div
              key={svc.id}
              className="border rounded-xl p-4 shadow-md bg-white"
            >
              <h2 className="text-xl font-semibold">{svc.title}</h2>
              <p className="text-gray-700">Price: ₹{svc.price}</p>
              <p className="text-gray-700">Time Required: {svc.time_req}</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleEdit(svc)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(svc.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Services;
