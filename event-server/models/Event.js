import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  date: Date,
  location: String,
  price: Number,
  availableSeats: Number
});

export default mongoose.model("Event", eventSchema);