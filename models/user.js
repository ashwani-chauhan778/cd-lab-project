const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  gender: { type: String, required: true },
  number: { type: String, required: true },
  coursesEnrolled: [{ courseName: String }],
});

userSchema.plugin(passportLocalMongoose); // adds username + password hashing

module.exports = mongoose.model("User", userSchema);
