import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // 🔥 Load user on mount
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  // 🔥 Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h1 className="logo">EVENTIFY</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {/* ✅ ADMIN ONLY */}
        {user?.role === "admin" && (
          <Link to="/create">Create Event</Link>
        )}

        <Link to="/bookings">Bookings</Link>
      </div>

      <div className="auth-buttons">
        {!user ? (
          <>
            <Link to="/login"><button>Login</button></Link>
            <Link to="/signup"><button className="signup">Sign Up</button></Link>
          </>
        ) : (
          <button onClick={handleLogout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;