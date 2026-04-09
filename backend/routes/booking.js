const express = require("express");
const router = express.Router();
const Booking = require("../models/booking");

// Save booking
router.post("/", async (req, res) => {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ message: "Saved" });
});

// Get bookings
router.get("/:username", async (req, res) => {
    const data = await Booking.find({ username: req.params.username });
    res.json(data);
});

module.exports = router;