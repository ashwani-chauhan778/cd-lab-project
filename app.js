const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const flash = require("connect-flash");
const courseRouter = require("./routes/course");
const authRouter = require("./routes/auth");

const app = express();

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/cdlab")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((e) => console.log("❌ MongoDB error:", e));

// Setup
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Session
app.use(session({
  secret: "mysecretkey",
  resave: false,
  saveUninitialized: false,
}));

// Passport
app.use(passport.initialize());
app.use(passport.session());

// Flash messages
app.use(flash());

// Make user & flash available in all views
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// Routes
app.use("/", authRouter);
app.use("/courses", courseRouter);

// Home redirect
app.get("/", (req, res) => res.redirect("/courses"));

// Start server
app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
