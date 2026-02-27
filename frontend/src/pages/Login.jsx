import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "./auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const { data } = await API.post("/auth/login", form);

      login(data);
      setForm({ email: "", password: "" });

      navigate("/dashboard");

    } catch {
      setError("Invalid email or password");

      // 🔥 Clear only password
      setForm((prev) => ({
        ...prev,
        password: ""
      }));

      // Remove error after 3 seconds
      setTimeout(() => {
        setError("");
      }, 3000);
    }
  };

  return (
    <div className="auth-container">
      <form
        className="auth-card"
        onSubmit={handleSubmit}
        autoComplete="off"
      >
        <h2>Login</h2>

        {/* Hidden fake inputs to disable autofill */}
        <input type="text" style={{ display: "none" }} />
        <input type="password" style={{ display: "none" }} />

        <input
          type="email"
          name="random_login_email"
          autoComplete="new-email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          name="random_login_password"
          autoComplete="new-password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        {error && <p className="error-text">{error}</p>}

        <button className="glow-btn">
          Login
        </button>
      </form>
    </div>
  );
}