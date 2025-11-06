const { validationResult } = require("express-validator");
const { Courses } = require("../Modles/CourseModel");
const {  Status, HttpStatusType } = require("../utlites/HttpStatus");

const GetAllCourses = async (req, res) => {
  let Limit=req.query.Limit ||4;
  let page=req.query.page ||1;
  let skip=(page-1)*Limit;
  console.log(req.query)
  console.log(Limit,page,skip);
  const CoursesList = await Courses.find({},{"__v":false}).limit(Limit).skip(skip);
   res.status(HttpStatusType.OK).json({status: Status.SUCCESS, data: {   Courses: CoursesList }})
};

const GetSingelCourse = async (req, res) => {
  try {
    const cours = await Courses.findById(req.params.courseId,{"__v":false});

    cours
      ? res.status(HttpStatusType.OK).json({status: Status.SUCCESS, data: {   Course: cours }})
      : res.status(HttpStatusType.OK).json({status: Status.SUCCESS, data: null});
      
  } catch (err) {
    res.status(HttpStatusType.BAD_REQUEST).json({status : Status.ERROR,"message" :err.message});
  }
};

const AddCourse = async (req, res) => {
  //with express validitor
  const Errors = validationResult(req);
  if (!Errors.isEmpty()) {
    return res.status(HttpStatusType.BAD_REQUEST).json({status : Status.FAIL,"data" :Errors.array()});
  }

  const NewCourse = new Courses(req.body);
  await NewCourse.save();
  res.status(HttpStatusType.CREATED).json({status: Status.SUCCESS, data: {   Course: NewCourse }});
};


const UpdateCourse = async (req, res) => {
  const Errors = validationResult(req);
  if (!Errors.isEmpty()) {
    return res.status(HttpStatusType.BAD_REQUEST).json({status : Status.FAIL,"data" :Errors.array()});
  }

  try {
    await Courses.updateOne({ _id: req.params.courseId }, { $set: req.body });
  } catch (err) {
    return res.status(HttpStatusType.BAD_REQUEST).json({status : Status.ERROR,"message" :err.message});
  }

  const UpdetedCourse = await Courses.findById(req.params.courseId);

 res.status(HttpStatusType.OK).json({status: Status.SUCCESS, data: {   Course: UpdetedCourse}})
};

const DeleteCourse = async (req, res) => {
  try {
    const result = await Courses.deleteOne({ _id: req.params.courseId });
    if (result.deletedCount == 0) {
      return res.status(HttpStatusType.NOT_FOUND).json({status: Status.FAIL, data: null});
    }
  } catch (err) {
    return res.status(HttpStatusType.BAD_REQUEST).json({status: Status.ERROR, message: err.message});
  }

 res.status(HttpStatusType.OK).json({status: Status.SUCCESS, data: null});
};

module.exports = {
  DeleteCourse,
  UpdateCourse,
  AddCourse,
  GetSingelCourse,
  GetAllCourses,
};
