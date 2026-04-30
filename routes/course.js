const express = require("express");
const router = express.Router();
const Course = require("../models/course");

// Middleware: check if logged in
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  req.flash("error", "Please login first!");
  res.redirect("/login");
}

// INDEX - show all courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.render("courses/index", { courses });
});

// NEW - show form to create
router.get("/new", isLoggedIn, (req, res) => {
  res.render("courses/new");
});

// CREATE - save new course
router.post("/", isLoggedIn, async (req, res) => {
  try {
    const course = new Course(req.body.course);
    await course.save();
    req.flash("success", "Course created!");
    res.redirect("/courses");
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/course/new");
  }
});

// SHOW - show one course
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.render("courses/show", { course });
});

// EDIT - show edit form (courseName disabled)
router.get("/:id/edit", isLoggedIn, async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.render("courses/edit", { course });
});

// UPDATE - save edits
router.post("/:id", isLoggedIn, async (req, res) => {
  try {
    const { price, image, duration, courseStartDate } = req.body.course;
    await Course.findByIdAndUpdate(req.params.id, { price, image, duration, courseStartDate });
    req.flash("success", "Course updated!");
    res.redirect(`/courses/${req.params.id}`);
  } catch (e) {
    req.flash("error", e.message);
    res.redirect(`/courses/${req.params.id}/edit`);
  }
});

// DELETE
router.post("/:id/delete", isLoggedIn, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  req.flash("success", "Course deleted.");
  res.redirect("/courses");
});

module.exports = router;
