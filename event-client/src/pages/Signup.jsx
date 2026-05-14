import { useState } from "react";
import { signup } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Signup() {
  const [form, setForm] = useState({ role: "user" });
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await signup(form);
      alert("Signup successful 🎉");
      navigate("/login");
     } 
    //catch (err) {
    //   alert(err.response?.data?.message || "Signup failed");
    // }
    catch (err) {
  console.error("FULL ERROR:", err);
  console.log("RESPONSE:", err.response);

  alert(err.response?.data?.message || err.message || "Signup failed ❌");
}
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Sign Up</h2>

        <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
        <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
        <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} />

        <select onChange={e => setForm({...form, role: e.target.value})}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={handleSignup}>Sign Up</button>

        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

export default Signup;