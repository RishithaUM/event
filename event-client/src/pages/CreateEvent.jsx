import { useState, useEffect } from "react";
import { createEvent } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./CreateEvent.css";
function CreateEvent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    image: "",
    location: "",
    date: "",
    price: "",
    description: "",
    availableSeats: ""
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.role !== "admin") {
      alert("Access denied");
      navigate("/");
    }
  }, []);

 const handleChange = (e) => {
  const { name, value } = e.target;

  setForm({
    ...form,
    [name]:
      name === "price" || name === "availableSeats"
        ? value === "" ? "" : Number(value)
        : value
  });
};

const handleSubmit = async () => {
  if (!form.title || !form.date || !form.availableSeats) {
    alert("Please fill all required fields!");
    return;
  }

  if (isNaN(form.availableSeats)) {
    alert("Seats must be a valid number ❌");
    return;
  }

  try {
    await createEvent(form);
    alert("Event Created 🎉");
  } catch (err) {
    console.error(err);
    alert("Failed to create event ❌");
  }
};
return (
  <div className="create-page">
    <div className="create-card" style={{}}>
      <h2>Create Event</h2>

      <input
        name="title"
        placeholder="Event Title"
        onChange={handleChange}
        required
      />

      <input
        name="image"
        placeholder="Image URL"
        onChange={handleChange}
      />

      <input
        name="location"
        placeholder="Location"
        onChange={handleChange}
      />

      <input
        type="date"
        name="date"
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="price"
        placeholder="Price (₹)"
        min={0}
        onChange={handleChange}
      />

      {/* 🔥 IMPORTANT FIX */}
      <input
        type="number"
        name="availableSeats"
        placeholder="Available Seats"
        min={1}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Event Description"
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        Create Event
      </button>
    </div>
  </div>
);
}
export default CreateEvent;