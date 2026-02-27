import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./auth.css";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [hideForm, setHideForm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "password") {
      const passwordErrors = {};

      if (!/[A-Z]/.test(value))
        passwordErrors.capital = "Must contain at least 1 capital letter";

      if (!/[0-9]/.test(value))
        passwordErrors.number = "Must contain at least 1 number";

      if (!/[!@#$%^&*]/.test(value))
        passwordErrors.special = "Must contain at least 1 special character";

      setErrors((prev) => ({
        ...prev,
        capital: passwordErrors.capital,
        number: passwordErrors.number,
        special: passwordErrors.special
      }));
    } else {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const selectRole = (role) => {
    setForm({ ...form, role });
    setErrors((prev) => ({ ...prev, role: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess("");

    if (!form.name.trim())
      return setErrors({ name: "Name is required" });

    if (!form.email.includes("@"))
      return setErrors({ email: "Enter valid email" });

    if (!form.role)
      return setErrors({ role: "Please select a role" });

    try {
      await API.post("/auth/register", form);

      setSuccess("Registration successful! Redirecting...");

      setForm({
        name: "",
        email: "",
        password: "",
        role: ""
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {

      const message =
        error.response?.data?.message ||
        error.response?.data ||
        "Registration failed";

      // 🔥 IMPORTANT FIX: check using includes()
      if (message.toLowerCase().includes("exist")) {

        setHideForm(true);
        setErrors({ general: message });

        setTimeout(() => {
          setHideForm(false);
          setErrors({});
          setForm({
            name: "",
            email: "",
            password: "",
            role: ""
          });
        }, 4000);

      } else {
        setErrors({ general: message });
      }
    }
  };

  return (
    <div className="auth-container">
      <form
        className="auth-card"
        onSubmit={handleSubmit}
        autoComplete="off"
      >
        <h2>Create Account</h2>

        {success && (
          <p className="success-text">{success}</p>
        )}

        {errors.general && (
          <p className="error-text">{errors.general}</p>
        )}

        {!hideForm && (
          <>
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              autoComplete="off"
            />
            {errors.name && (
              <p className="error-text">{errors.name}</p>
            )}

            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="abc@gmail.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="off"
            />
            {errors.email && (
              <p className="error-text">{errors.email}</p>
            )}

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Strong password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
            />

            {errors.capital && (
              <p className="error-text">{errors.capital}</p>
            )}
            {errors.number && (
              <p className="error-text">{errors.number}</p>
            )}
            {errors.special && (
              <p className="error-text">{errors.special}</p>
            )}

            <label>Choose Role</label>
            <div className="role-container">
              {["citizen", "volunteer", "admin"].map((role) => (
                <button
                  type="button"
                  key={role}
                  className={`role-btn ${
                    form.role === role ? "active-role" : ""
                  }`}
                  onClick={() => selectRole(role)}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>

            {errors.role && (
              <p className="error-text">{errors.role}</p>
            )}

            <button type="submit" className="glow-btn">
              Register
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default Register;