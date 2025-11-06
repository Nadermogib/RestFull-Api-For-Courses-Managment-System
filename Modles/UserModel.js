
const mongoose = require("mongoose");
const {Role} =require('../utlites/UserRols')
const UserSchema = new mongoose.Schema({
  Name: {
    type: String,
    required: true,
  },
   Email: {
    type: String,
    required: true,
  },
  Password: {
    type: String,
    required: true,
  },
  Token:{
    type:String
  },
  Role:{
    type:String,
    enum:[Role.ADMIN,Role.MANAGER,Role.USER],
    default:Role.USER
  }
  ,
  avatar:{
    type:String,
    default:'Uplodes/profile.jpg'

  }
});
const Users = mongoose.model("Users", UserSchema);
module.exports = { Users };