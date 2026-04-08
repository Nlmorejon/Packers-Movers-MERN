const router = require("express").Router();
const Booking = require("../models/booking.js");

// CREATE booking
router.post("/", async (req, res) => {
  const newBooking = new Booking(req.body);
  await newBooking.save();
  res.json(newBooking);
});

// GET all bookings
router.get("/", async (req, res) => {
  const data = await Booking.find();
  res.json(data);
});

module.exports = router;