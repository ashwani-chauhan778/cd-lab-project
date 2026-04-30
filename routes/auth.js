const express = require("express");
const router = express.Router();
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("../models/user");

// Setup passport strategy
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// REGISTER - GET
router.get("/register", (req, res) => {
  res.render("auth/register");
});

// REGISTER - POST
router.post("/register", async (req, res) => {
  try {
    const { username, gender, number, password } = req.body;
    const newUser = new User({ username, gender, number });
    const registered = await User.register(newUser, password);
    req.login(registered, (err) => {
      if (err) return next(err);
      req.flash("success", "Welcome! Registered successfully.");
      res.redirect("/courses");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/register");
  }
});

// LOGIN - GET
router.get("/login", (req, res) => {
  res.render("auth/login");
});

// LOGIN - POST
router.post("/login", passport.authenticate("local", {
  failureRedirect: "/login",
  failureFlash: true,
}), (req, res) => {
  req.flash("success", `Welcome back, ${req.user.username}!`);
  res.redirect("/courses");
});

// LOGOUT
router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash("success", "Logged out successfully.");
    res.redirect("/login");
  });
});

module.exports = router;
