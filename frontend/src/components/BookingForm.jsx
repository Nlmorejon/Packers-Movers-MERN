import { useState } from "react";
import axios from "axios";

function BookingForm() {
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    pickupLocation: "",
    dropLocation: ""
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/bookings", form);

      // ✅ Show success message
      setSuccess("✅ Booking submitted successfully!");

      // ✅ Clear form
      setForm({
        customerName: "",
        phone: "",
        pickupLocation: "",
        dropLocation: ""
      });

      // ✅ Auto-hide message after 3 seconds
      setTimeout(() => setSuccess(""), 3000);

    } catch (err) {
      setSuccess("❌ Error connecting to backend");
    }
  };

  return (
    <form onSubmit={submitHandler} style={styles.form}>
      
      {/* ✅ SUCCESS MESSAGE */}
      {success && <p style={styles.success}>{success}</p>}

      <input
        name="customerName"
        placeholder="Name"
        value={form.customerName}
        onChange={handleChange}
        style={styles.input}
      />

      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        style={styles.input}
      />

      <input
        name="pickupLocation"
        placeholder="Pickup Location"
        value={form.pickupLocation}
        onChange={handleChange}
        style={styles.input}
      />

      <input
        name="dropLocation"
        placeholder="Drop Location"
        value={form.dropLocation}
        onChange={handleChange}
        style={styles.input}
      />

      <button style={styles.button}>Book Now</button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column"
  },

  success: {
    background: "#16a34a",
    color: "white",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "10px",
    textAlign: "center"
  },

  input: {
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },

  button: {
    background: "#4facfe",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default BookingForm;