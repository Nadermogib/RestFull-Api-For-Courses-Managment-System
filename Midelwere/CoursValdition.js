const { body } = require("express-validator");

const valid=()=>{


         return  [
    body("CourseName")
      .notEmpty()
      .withMessage("CourseName Most Provided")
      .isLength({ min: 2 })
      .withMessage("CourseName at list 2 digit")
      .isLength({ max: 20 })
      .withMessage("CourseName at most 20 digit"),
    body("Price")
      .notEmpty()
      .withMessage("Price Most Provided")
      .isLength({ min: 1 })
      .withMessage("Price at list 1 digit")
      .isLength({ max: 4 })
      .withMessage("Price at most 9999 "),
    ]
}
module.exports={valid}

