import { useEffect, useState } from "react";
import { getBookings, deleteBooking } from "../services/api";
import "./Bookings.css";

function Bookings() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = () => {
    getBookings().then(res => setData(res.data));
  };

  const handleDelete = (id) => {
    deleteBooking(id).then(fetchBookings);
  };

  return (
    <div className="bookings-container">
      <h2>Your Bookings</h2>

      <div className="booking-grid">
        {data.map(b => (
          <div key={b._id} className="booking-card">

            {/* ✅ NOW WORKS */}
            <img src={b.eventImage} alt="" className="event-img" />

            <h3>{b.eventTitle}</h3>

            <p>📍 {b.eventLocation}</p>
            <p>
              📅 {new Date(b.eventDate).toLocaleDateString("en-IN")}
            </p>
            <p>💰 ₹{b.eventPrice}</p>

            <hr />

            <p><b>👤 Name:</b> {b.userName}</p>
            <p><b>🎟 Tickets:</b> {b.tickets}</p>

            <button
              className="cancel-btn"
              onClick={() => handleDelete(b._id)}
            >
              Cancel Booking
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Bookings;