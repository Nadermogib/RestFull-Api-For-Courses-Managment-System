const {  Status, HttpStatusType } = require("../utlites/HttpStatus");
const jwt = require('jsonwebtoken')
module.exports= (req,res,next)=>{
   
    Token=(req.headers['Authorization']||req.headers['authorization']).split(' ')[1]
    if (!Token) return res.status(HttpStatusType.NOT_FOUND).json({status : Status.ERROR,"message" :"Token required"})
        try{
     const verifyToken=jwt.verify(Token,process.env.SECRET_KEY)
      req.CurentUser=verifyToken.Role
    console.log(verifyToken.Role)
    }catch(err){

    return res.status(HttpStatusType.NOT_FOUND).json({status : Status.ERROR,"message" :err.message})
    }
   
    
   
    next()
}