import BookingForm from "../components/BookingForm";
import bgImage from "../assets/images/moving.jpg";

function Booking() {
  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <h1 style={styles.title}>🚚 Book Your Move</h1>

        <div style={styles.card}>
          <BookingForm />
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    paddingTop: "80px",
    minHeight: "100vh",

    // Background image
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    display: "flex",
    justifyContent: "center"
  },

  overlay: {
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.55)", // dark overlay
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  },

  title: {
    marginBottom: "20px",
    textAlign: "center",
    color: "white",
    fontSize: "32px"
  },

  card: {
    background: "rgba(30, 41, 59, 0.85)", // glass look
    padding: "25px",
    borderRadius: "12px",
    width: "320px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
  }
};

export default Booking;