const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema({
  CourseName: {
    type: String,
    required: true,
  },
  Price: {
    type: Number,
    required: true,
  },
});
const Courses = mongoose.model("Courses", CourseSchema);
module.exports = { Courses };
