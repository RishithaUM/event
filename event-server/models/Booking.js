import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  tickets: { type: Number, required: true },
  phone: String,
  email: { type: String, required: true },

  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },

  eventTitle: String,
  eventImage: String,
  eventDate: String,
  eventLocation: String,
  eventPrice: Number
});

export default mongoose.model("Booking", bookingSchema);