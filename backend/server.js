const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const User = require("./models/user");

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/heritagehub")
.then(async () => {
    console.log("MongoDB Connected");

    const count = await User.countDocuments();
    if (count === 0) {
        await User.create({ username: "admin", password: "admin" });
        console.log("Default admin user created: admin/admin");
    }
})
.catch(err => console.log(err));

// API Routes FIRST
app.use("/api/auth", require("./routes/Auth"));
app.use("/api/bookings", require("./routes/booking"));

// THEN serve static files
app.use(express.static(path.join(__dirname, "../frontend")));

// SPA fallback middleware
app.use((req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});