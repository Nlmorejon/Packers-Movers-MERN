const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());              // ✅ IMPORTANT
app.use(express.json());      // ✅ IMPORTANT

mongoose.connect("mongodb://127.0.0.1:27017/moversDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.use("/api/bookings", require("./routes/bookingroutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});