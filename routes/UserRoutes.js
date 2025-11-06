const express = require("express");
 const VerifyToken=require('../Midelwere/VerifyToken')
const { GetAllUsers,Register,Login }=require('../Controlar/UsersCont')
const multer  = require('multer')
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'Uplodes')
  },
  filename: function (req, file, cb) {
    const ex=file.mimetype.split('/')[1]
    const filename = `UserProfile-${Date.now()}.${ex}`
    cb(null,filename);
  }
})
const fileFilter=(req,fail,cb,res)=>{

    const imegtype=fail.mimetype.split('/')[0]
    if(imegtype=='image'){
        return cb(null,true)
    }else{
        req.notIameg=true
        
        return cb(null,false)
    }
}
const upload = multer({ storage: storage ,fileFilter:fileFilter })
const Route = express.Router();
//Git all user
Route.route("/").get(VerifyToken,GetAllUsers);

//Regerstr New user
Route.route("/Register").post(upload.single('avatar'),Register);

//login user
Route.route("/Login").post(Login);

module.exports = { UsersRoutes: Route };
