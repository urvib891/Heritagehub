const express = require("express");
const router = express.Router();
const User = require("../models/user");

// Signup
router.post("/signup", async (req, res) => {
    const { username, password } = req.body;

    const user = new User({ username, password });
    await user.save();

    res.json({ message: "User created" });
});

// Login
router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    if (user) res.json({ success: true });
    else res.json({ success: false });
});

module.exports = router;