const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  customerName: String,
  phone: String,
  pickupLocation: String,
  dropLocation: String
});

module.exports = mongoose.model("Booking", bookingSchema);