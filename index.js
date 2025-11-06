const express = require("express");
require('dotenv').config()
const App = express();
const { CoursRoutes } = require("./routes/CourseRoutes");
const mongoose = require("mongoose");
const {UsersRoutes }= require("./routes/UserRoutes");
const Path =require('path')


App.use(express.json());

//connect to mongoDB
mongoose
  .connect(
    process.env.DB_URL
  )
  .then(() => {
    console.log("ConectToDB Secussfuly");
  });

App.use("/Uplodes",express.static(Path.join(__dirname,'Uplodes')))
App.use("/api/Courses", CoursRoutes);
App.use("/api/Users",UsersRoutes)

App.listen(process.env.PORT || 4000, () => {
  console.log(`server start listen in port :${process.env.PORT}`);
});


// App.all('*',(req,res,next)=>{
//   res.status(404).json({status: "fail", message:`Can't find ${req.originalUrl} on this server`});

// })
