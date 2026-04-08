import { useState } from "react";
import { useNavigate } from "react-router-dom";
import moverImage from "../assets/images/mover.jpg";

function Login() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (user.username === "admin" && user.password === "1234") {
      localStorage.setItem("admin", "true");
      navigate("/admin");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.page}>
      <form onSubmit={handleLogin} style={styles.card}>

        {/* 🖼️ IMAGE */}
        <img src={moverImage} alt="Mover" style={styles.image} />

        <h2 style={styles.title}>Admin Login</h2>

        <input
          placeholder="Username"
          onChange={(e)=>setUser({...user, username:e.target.value})}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setUser({...user, password:e.target.value})}
          style={styles.input}
        />

        <button style={styles.button}>Login</button>
      </form>
    </div>
  );
}

const styles = {
  page: {
    paddingTop: "80px",
    minHeight: "100vh",
    background: "linear-gradient(to right, #0f172a, #1e293b)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  card: {
    background: "#1e293b",
    padding: "35px",
    borderRadius: "12px",
    color: "white",
    textAlign: "center",
    width: "360px", // ✅ bigger card
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)"
  },

  image: {
    width: "100%",
    height: "200px", // ✅ bigger image
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "20px"
  },

  title: {
    marginBottom: "20px"
  },

  input: {
    display: "block",
    marginBottom: "12px",
    padding: "10px",
    width: "100%",
    borderRadius: "6px",
    border: "none"
  },

  button: {
    width: "60%",
    padding: "10px",
    background: "#4facfe",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Login;