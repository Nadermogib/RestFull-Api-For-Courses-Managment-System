const express = require("express");
const { valid } = require("../Midelwere/CoursValdition");
const VerifyToken =require('../Midelwere/VerifyToken')
const Allowwd =require('../Midelwere/Allowed')
const {Role}=require('../utlites/UserRols')
const {
  DeleteCourse,
  UpdateCourse,
  AddCourse,
  GetSingelCourse,
  GetAllCourses,
} = require("../Controlar/CoursesCont");
const Allowed = require("../Midelwere/Allowed");

const Route = express.Router();

Route.route("/")
   .get( GetAllCourses)
   
   .post( valid(), AddCourse)

//Get specefice Course
Route.route("/:courseId")
     .get( GetSingelCourse)
     .patch(valid(),VerifyToken,Allowed(Role.MANAGER), UpdateCourse)
     .delete(VerifyToken,Allowed(Role.ADMIN,Role.MANAGER), DeleteCourse);


module.exports = { CoursRoutes: Route };
