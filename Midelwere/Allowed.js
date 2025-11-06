const {  Status, HttpStatusType } = require("../utlites/HttpStatus");
module.exports=(...allowdUser)=>{

    return (req,res,next)=>{
        if(!allowdUser.includes(req.CurentUser)){
           return res.status(HttpStatusType.NOT_FOUND).json({status : Status.ERROR,"message" :"Not authorized"})
        }
        next()
    }
}