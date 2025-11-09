import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      alert(res.data.message);
      navigate("/dashboard");  // ✅ Redirect to dashboard
    } catch (err) {
      alert("Registration failed");
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Register to continue</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="name"
            type="text"
            placeholder="Enter Name"
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            name="email"
            type="email"
            placeholder="Enter Email"
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>Register</button>
        </form>

        <p style={styles.switchText}>
          Already have an account?
          <Link to="/" style={styles.link}> Login</Link>
        </p>
      </div>
    </div>
  );
}

/* ✅ Internal Styling */
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(120deg,#5b86e5,#36d1dc)",
    fontFamily: "Poppins, sans-serif",
    width: "100vw"
  },
  card: {
    background: "#fff",
    padding: "35px",
    width: "360px",
    borderRadius: "16px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
    textAlign: "center",
  },
  title: {
    marginBottom: "6px",
    color: "#333",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "20px",
  },
  form: {
    width: "100%",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "8px 0",
    border: "none",
    outline: "none",
    background: "#f3f3f3",
    borderRadius: "8px",
    fontSize: "14px",
    color: "#555",
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "12px",
    border: "none",
    background: "#36d1dc",
    color: "white",
    fontSize: "15px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  switchText: {
    marginTop: "14px",
    fontSize: "14px",
    color: "#555",
  },
  link: {
    marginLeft: "4px",
    color: "#3c6ed9",
    fontWeight: "bold",
    textDecoration: "none",
    cursor: "pointer",
  },
};
