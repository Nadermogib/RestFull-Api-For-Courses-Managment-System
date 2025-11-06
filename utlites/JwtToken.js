const jwt = require('jsonwebtoken');
module.exports=(paylod)=>{

       const Token= jwt.sign(paylod, process.env.SECRET_KEY,{expiresIn:'1m'})
       return Token
}