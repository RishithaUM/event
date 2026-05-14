import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import Event from "./models/Event.js";
import Booking from "./models/Booking.js";
import User from "./models/User.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

//
// ================= AUTH =================
//

// Signup
app.post("/signup", async (req, res) => {
  try {
    const { email, role } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 🔥 default role = user
    const user = await User.create({
      ...req.body,
      role: role || "user"
    });

    res.json(user);

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json(user);

  } catch (err) {
    res.status(500).json(err);
  }
});

//
// ================= EVENTS =================
//

// Create Event
app.post("/api/events", async (req, res) => {
  try {
    const { title, date, availableSeats } = req.body;

    if (!title || !date || !availableSeats) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const event = new Event({
      ...req.body,
      price: Number(req.body.price) || 0,
      availableSeats: Number(availableSeats)
    });

    if (isNaN(event.availableSeats)) {
      return res.status(400).json({ message: "Invalid seats value" });
    }

    const saved = await event.save();
    res.json(saved);

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

// Get Events
app.get("/api/events", async (req, res) => {
  try {
    res.json(await Event.find());
  } catch (err) {
    res.status(500).json(err);
  }
});

// Delete Event
app.delete("/api/events/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

//
// ================= BOOKINGS =================
//

// Create Booking (reduce seats)
app.post("/api/bookings", async (req, res) => {
  try {
    const { eventId, tickets } = req.body;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const ticketCount = Number(tickets);

    if (isNaN(ticketCount) || ticketCount <= 0) {
      return res.status(400).json({ message: "Invalid ticket count" });
    }

    if (event.availableSeats < ticketCount) {
      return res.status(400).json({ message: "Not enough seats" });
    }

    // 🔥 update seats safely
    event.availableSeats = Number(event.availableSeats) - ticketCount;
    await event.save();

    // 🔥 REMOVE ANY BAD FIELD LIKE availableSeats
    const cleanData = {
      userName: req.body.userName,
      email: req.body.email,
      phone: req.body.phone,
      tickets: ticketCount,
      eventId: req.body.eventId,
      eventTitle: req.body.eventTitle,
      eventImage: req.body.eventImage,
      eventDate: req.body.eventDate,
      eventLocation: req.body.eventLocation,
      eventPrice: req.body.eventPrice,
    };

    const booking = new Booking(cleanData);
    const saved = await booking.save();

    res.json(saved);

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

// Get Bookings (admin/user)
app.get("/api/bookings", async (req, res) => {
  try {
    const { email, role } = req.query;

    if (role === "admin") {
      return res.json(await Booking.find());
    }

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    res.json(await Booking.find({ email }));

  } catch (err) {
    res.status(500).json(err);
  }
});

// Cancel Booking (restore seats)
app.delete("/api/bookings/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const event = await Event.findById(booking.eventId);

    if (event) {
      event.availableSeats += Number(booking.tickets);
      await event.save();
    }

    await Booking.findByIdAndDelete(req.params.id);

    res.json({ message: "Booking cancelled & seats restored" });

  } catch (err) {
    res.status(500).json(err);
  }
});

//
// ================= DB =================
//

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

//
// ================= SERVER =================
//

app.listen(5000, () => {
  console.log("Server running on 5000");
});