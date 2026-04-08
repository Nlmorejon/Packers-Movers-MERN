import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("admin");

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/login");
  };

  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>🚚 UpAndGo</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>

        {isAdmin && (
          <Link to="/admin" style={styles.link}>Dashboard</Link>
        )}

        {!isAdmin ? (
          <Link to="/login" style={styles.button}>Login</Link>
        ) : (
          <button onClick={handleLogout} style={styles.button}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    position: "relative",
    top: 0,
    left: 0,
    width: "93%",
    background: "#020617",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    color: "white",
    zIndex: 1000
  },

  logo: {
    margin: 0
  },

  links: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },

  link: {
    color: "white",
    textDecoration: "none"
  },

  button: {
    padding: "8px 15px",
    background: "#4facfe",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Navbar;