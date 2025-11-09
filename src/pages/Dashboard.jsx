import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [form, setForm] = useState({
    title: "",
    country: "",
    description: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function addDestination(e) {
    e.preventDefault();
    await API.post("/destinations", form);
    setForm({ title: "", country: "", description: "" });
    loadDestinations();
  }

  async function loadDestinations() {
    const res = await API.get("/destinations");
    setDestinations(res.data);
  }

  async function handleDelete(id) {
    const ok = confirm("Delete this destination?");
    if (!ok) return;
    await API.delete(`/destinations/${id}`);
    setDestinations(prev => prev.filter(d => d._id !== id));
  }

  async function handleLogout() {
    await API.post("/auth/logout");
    navigate("/");
  }

  useEffect(() => {
    loadDestinations();
  }, []);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2 style={styles.title}>Travel Destinations</h2>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </header>

      <form onSubmit={addDestination} style={styles.form}>
        <input
          name="title"
          value={form.title}
          placeholder="Destination Title"
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="country"
          value={form.country}
          placeholder="Country"
          onChange={handleChange}
          required
          style={styles.input}
        />

        <textarea
          name="description"
          value={form.description}
          placeholder="Description"
          onChange={handleChange}
          style={styles.textarea}
        />

        <button type="submit" style={styles.addBtn}>Add Destination</button>
      </form>

      <h3 style={styles.subtitle}>Your Travel List</h3>

      <div style={styles.cardContainer}>
        {destinations.map((d) => (
          <div key={d._id} style={styles.card}>
            <h4 style={styles.cardTitle}>{d.title}</h4>
            <p style={styles.cardCountry}>{d.country}</p>
            <p style={styles.cardDesc}>{d.description}</p>
            <button onClick={() => handleDelete(d._id)} style={styles.deleteBtn}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ✅ Internal styling */
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Poppins, sans-serif",
    background: "#f3f4f6",
    minHeight: "100vh",
    width: "95vw"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "600",
    color: "#555",
  },
  logoutBtn: {
    background: "#ff4b4b",
    color: "white",
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  },
  form: {
    marginTop: "20px",
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  },
  input: {
    width: "98%",
    padding: "12px",
    marginTop: "8px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    background: "#fafafa",
    fontSize: "14px",
    color: "#555",
  },
  textarea: {
    width: "98%",
    padding: "12px",
    marginTop: "8px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    background: "#fafafa",
    fontSize: "14px",
    minHeight: "80px",
    color: "#555",
  },
  addBtn: {
    marginTop: "12px",
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    color: "white",
    background: "#36d1dc",
    fontSize: "15px",
    cursor: "pointer",
  },
  subtitle: {
    marginTop: "30px",
    marginBottom: "10px",
    fontSize: "20px",
    fontWeight: "500",
    color: "#555",
  },
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "16px",
  },
  card: {
    background: "white",
    padding: "16px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  },
  cardTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "600",
    color: "#555",
  },
  cardCountry: {
    color: "#5b86e5",
    margin: "6px 0",
    fontWeight: "500",
  },
  cardDesc: {
    fontSize: "14px",
    color: "#444",
  },
  deleteBtn: {
    marginTop: "10px",
    width: "100%",
    padding: "8px",
    background: "#ff4b4b",
    color: "white",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
};
