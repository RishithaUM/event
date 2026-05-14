import "./EventCard.css";
import { createBooking } from "../services/api";
import { useState } from "react";

function EventCard({ event, onDelete, refreshEvents }) {
  const [showForm, setShowForm] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tickets, setTickets] = useState(1);
  const [loading, setLoading] = useState(false);

  const shortText =
    event.description?.length > 80
      ? event.description.slice(0, 80) + "..."
      : event.description;

  // 🔥 HANDLE TICKET INPUT SAFELY
  const handleTicketChange = (value) => {
    const num = Number(value);

    if (value === "") {
      setTickets("");
      return;
    }

    if (isNaN(num)) return;

    if (num < 1) {
      setTickets(1);
    } else if (num > event.availableSeats) {
      setTickets(event.availableSeats);
    } else {
      setTickets(num);
    }
  };

  // 🔥 BOOK FUNCTION
  const handleBooking = async () => {
    if (!user) {
      alert("Please login first ⚠️");
      return;
    }

    if (!name.trim() || !phone.trim()) {
      alert("Please fill all details!");
      return;
    }

    if (!tickets || isNaN(tickets) || tickets <= 0) {
      alert("Invalid ticket count ❌");
      return;
    }

    if (tickets > event.availableSeats) {
      alert("Not enough seats available ❌");
      return;
    }

    try {
      setLoading(true);

      await createBooking({
        userName: name,
        email: user.email,
        eventId: event._id,
        tickets: Number(tickets),
        phone,

        // ✅ SAFE DATA ONLY
        eventTitle: event.title,
        eventImage: event.image,
        eventDate: event.date,
        eventLocation: event.location,
        eventPrice: Number(event.price) || 0,
      });

      alert("Booking Confirmed 🎉");

      // reset form
      setShowForm(false);
      setName("");
      setPhone("");
      setTickets(1);

      refreshEvents && refreshEvents();

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Booking failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="event-card">
        <div className="card-image">
          <img src={event.image} alt={event.title} />
          <div className="price-tag">₹{event.price}</div>
        </div>

        <div className="card-content">
          <h3>{event.title}</h3>

          <p className="desc">
            {expanded ? event.description : shortText}
          </p>

          {event.description?.length > 80 && (
            <span
              className="read-more"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "Show Less" : "Read More"}
            </span>
          )}

          <div className="details">
            <span>📅 {new Date(event.date).toLocaleDateString("en-IN")}</span>
            <span>📍 {event.location}</span>
          </div>

          {/* 🔥 SEATS */}
          <p className="seats">
            🎟 Seats Left:{" "}
            <b style={{ color: event.availableSeats < 5 ? "red" : "green" }}>
              {event.availableSeats}
            </b>
          </p>

          <div className="card-actions">
            <button
              className="book-btn"
              disabled={event.availableSeats === 0}
              onClick={() => {
                if (!user) {
                  alert("Please login to book ⚠️");
                  return;
                }
                setShowForm(true);
              }}
            >
              {event.availableSeats === 0 ? "Sold Out" : "Book Now"}
            </button>

            {user?.role === "admin" && (
              <button
                className="delete-btn"
                onClick={() => onDelete(event._id)}
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 🔥 MODAL */}
      {showForm && (
        <div className="modal">
          <div className="modal-box">
            <h2>Book Event</h2>

            <input
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <input
              type="number"
              placeholder="Tickets"
              value={tickets}
              min={1}
              max={event.availableSeats}
              onChange={(e) => handleTicketChange(e.target.value)}
            />

            <div className="modal-btns">
              <button
                className="confirm"
                onClick={handleBooking}
                disabled={loading}
              >
                {loading ? "Processing..." : "Confirm"}
              </button>

              <button
                className="cancel"
                onClick={() => setShowForm(false)}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default EventCard;