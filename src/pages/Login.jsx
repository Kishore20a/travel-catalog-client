import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      alert(res.data.message);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      alert("Invalid email or password");
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Login to continue</p>

        <form onSubmit={handleSubmit} style={styles.form}>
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

          <button type="submit" style={styles.button}>Login</button>
        </form>

        <p style={styles.switchText}>
          Don't have an account?
          <Link to="/register" style={styles.link}> Register</Link>
        </p>
      </div>
    </div>
  );
}

/* ✅ Internal styling */
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(120deg,#36d1dc,#5b86e5)",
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
    background: "#5b86e5",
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
