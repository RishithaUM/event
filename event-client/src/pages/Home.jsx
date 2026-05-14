import { useEffect, useState } from "react";
import { getEvents, deleteEvent } from "../services/api";
import EventCard from "../components/EventCard";
import "./Home.css";

function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = () => {
    getEvents().then(res => setEvents(res.data));
  };

  const handleDelete = (id) => {
    deleteEvent(id).then(fetchEvents);
  };

  return (
    <div className="home">

      {/* 🔥 Intro Section (like subnavbar) */}
      <div className="intro">
        <p>
          Welcome to Eventify 🎉 — your one-stop platform to explore, book, and manage events.
          From cultural fests to corporate summits, we handle everything seamlessly.
        </p>
      </div>

      {/* 🔥 Info Cards Section */}
      <div className="info-grid">

        <div className="info-card">
          <h3>🎭 Cultural Events</h3>
          <p>Experience vibrant cultural festivals, music nights, and art showcases.</p>
        </div>

        <div className="info-card">
          <h3>🏢 Corporate Events</h3>
          <p>Professional conferences, startup meetups, and networking events.</p>
        </div>

        <div className="info-card">
          <h3>🎟 Easy Booking</h3>
          <p>Book tickets instantly with a simple and user-friendly interface.</p>
        </div>

        <div className="info-card">
          <h3>⚡ Fast Management</h3>
          <p>Create, update, and manage events effortlessly in one place.</p>
        </div>

      </div>

      {/* 🔥 Events Section */}
      <h1>Our Events</h1>

      <div className="event-grid">
        {events.map(e => (
          <EventCard key={e._id} event={e} onDelete={handleDelete} />
        ))}
      </div>
{/* 🔥 FOOTER */}
<div className="footer">

  <div className="footer-content">

    <div>
      <h3>Eventify </h3>
      <p>Your trusted platform for event booking and management.</p>
    </div>

    <div>
      <h4>Contact Us</h4>
      <p>📞 +91 98765 43210</p>
      <p>📧 eventify@gmail.com</p>
      <p>📍 Bangalore, India</p>
    </div>

    <div>
      <h4>Follow Us</h4>
      <p>🔗 LinkedIn</p>
      <p>📸 Instagram</p>
      <p>📘 Facebook</p>
    </div>

    <div>
      <h4>Custom Events</h4>
      <p>Want a personalized event?</p>
      <button className="custom-btn">Call Us To Book Custom Event</button>
    </div>

  </div>

  <p className="footer-bottom">© 2026 Eventify | All Rights Reserved</p>

</div>
    </div>
  );
}

export default Home;