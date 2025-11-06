

const {Users}=require("../Modles/UserModel")
const {  Status, HttpStatusType } = require("../utlites/HttpStatus");
var validator = require('validator');
const bcrypt=require('bcryptjs')
const JwtToken =require('../utlites/JwtToken');
const { Role } = require("../utlites/UserRols");
const GetAllUsers = async (req, res) => {
  let Limit=req.query.Limit ||30;
  let page=req.query.page ||1;
  let skip=(page-1)*Limit;
 

  const UsersList = await Users.find({},{"__v":false,Password:false,Token:false}).limit(Limit).skip(skip);
   res.status(HttpStatusType.OK).json({status: Status.SUCCESS, data: {   Users: UsersList }})
};

const Register=async(req,res)=>{
    try{
          const { Name, Email, Password ,Role}=req.body
          const HashPassword=await bcrypt.hash(Password,8)
            if(!validator.isEmail(Email)) return res.status(HttpStatusType.BAD_REQUEST).json({status : Status.FAIL,"data" :"Invalid Email"});
          const isExist=await Users.find({Email:Email})
        
             if(isExist.length!==0)  return res.status(HttpStatusType.BAD_REQUEST).json({status : Status.FAIL,"data" :"Email allReady exsit"});
             if(req.notIameg==true) return res.status(HttpStatusType.BAD_REQUEST).json({status : Status.FAIL,"data" :"file most be imege"});
             console.log(req.notIameg)
             const NewUser= new Users({ Name:Name,Email:Email,Password:HashPassword,Role:Role,avatar:req.file.filename})
             const Token= JwtToken({ Email: NewUser.Email ,Id:NewUser._id,Role:Role})
             NewUser.Token=Token
            await NewUser.save()
             res.status(HttpStatusType.OK).json({status: Status.SUCCESS, data: { User:{Name:Name,Email:Email,Password:HashPassword,Token:NewUser.Token,Role:Role}  }})
    
    }catch(error){
       return res.status(HttpStatusType.BAD_REQUEST).json({status: Status.ERROR, message: error.message});
     }
   
}

const Login = async (req, res) => {
  try {
    const {Email,Password}=req.body
    if(!Email || !Password)return res.status(HttpStatusType.NOT_FOUND).json({status : Status.ERROR,"message" :"Email and Password both required"})
   
    const user = await Users.findOne({Email:Email},{"__v":false});

    if( user!==null) {
      console.log(user)
      const MatchPass= await bcrypt.compare(Password,user.Password)
        if(MatchPass){
           const Token= JwtToken({ Email:user.Email ,Id:user._id,Role:user.Role})
          res.status(HttpStatusType.OK).json({status: Status.SUCCESS, data: {   Token:Token}})

         }
        else{
          res.status(HttpStatusType.OK).json({status : Status.FAIL,"message" :"Invalid Password"}) 
         }

    }else{
        res.status(HttpStatusType.OK).json({status : Status.FAIL,"message" :"Invalid Email"});
    }
  } catch (err) {
    res.status(HttpStatusType.BAD_REQUEST).json({status : Status.ERROR,"message" :err.message});
  }
};

module.exports = {
  
  GetAllUsers,Register,Login 
};
