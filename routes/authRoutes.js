const express = require("express");
const bcrypt = require("bcryptjs");

const router = express.Router();

const User = require("../models/User");


// REGISTER PAGE
router.get("/register", (req, res) => {
    res.render("register");
});


// LOGIN PAGE
router.get("/login", (req, res) => {
    res.render("login");
});


// REGISTER USER
router.post("/register", async (req, res) => {

    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
        name,
        email,
        password: hashedPassword,
    });

    res.redirect("/auth/login");
});


// LOGIN USER
router.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.send("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.send("Incorrect Password");
    }

    req.session.user = user;

    res.redirect("/");
});


// LOGOUT
router.get("/logout", (req, res) => {

    req.session.destroy();

    res.redirect("/");
});

module.exports = router;