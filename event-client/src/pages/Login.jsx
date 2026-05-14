import { useState } from "react";
import { login } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleLogin = async () => {
  try {
    const res = await login(form);

    localStorage.setItem("user", JSON.stringify(res.data));

    alert("Login successful 🎉");

    // 🔥 IMPORTANT: reload app so Navbar updates
    window.location.href = "/";

  } catch {
    alert("Invalid credentials ❌");
  }
};

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login</h2>

        <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
        <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} />

        <button onClick={handleLogin}>Login</button>

        <p>New here? <Link to="/signup">Create account</Link></p>
      </div>
    </div>
  );
}

export default Login;