import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const isAdmin = localStorage.getItem("admin");

    if (!isAdmin) {
      window.location.href = "/login";
    }

    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bookings");
      setBookings(res.data);
    } catch (err) {
      console.log("Error fetching bookings");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>📊 Movers Dashboard</h1>

        <div style={styles.table}>
          <div style={styles.headerRow}>
            <span>Name</span>
            <span>Phone</span>
            <span>Pickup</span>
            <span>Drop</span>
          </div>

          {bookings.length === 0 ? (
            <p style={styles.empty}>No bookings yet</p>
          ) : (
            bookings.map((b, i) => (
              <div key={i} style={styles.row}>
                <span>{b.customerName}</span>
                <span>{b.phone}</span>
                <span>{b.pickupLocation}</span>
                <span>{b.dropLocation}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
  paddingTop: "80px",
  minHeight: "100vh",
  background: "linear-gradient(to right, #0f172a, #1e293b)",
  display: "flex",
  justifyContent: "center"   // ✅ centers horizontally
},

  container: {
  width: "100%",
  maxWidth: "1000px",   // ✅ controls how wide content is
  padding: "0 20px",
  color: "white"
},

  title: {
    marginBottom: "20px",
    fontSize: "26px"
  },

  table: {
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
  },

  headerRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr 1fr",
    background: "linear-gradient(to right, #4facfe, #00f2fe)",
    padding: "12px",
    fontWeight: "bold"
  },

  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr 1fr",
    padding: "12px",
    background: "#1e293b",
    borderBottom: "1px solid #334155"
  },

  empty: {
    padding: "20px",
    textAlign: "center",
    color: "#94a3b8"
  }
};

export default Admin;