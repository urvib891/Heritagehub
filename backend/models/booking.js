const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    username: String,
    place: String,
    date: String,
    persons: Number,
    hotel: String,
    guide: String,
    taxi: String
});

module.exports = mongoose.model("Booking", BookingSchema);