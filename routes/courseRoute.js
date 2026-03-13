import express from 'express'
import { askAI, createCourse, createLecture, deleteStudyMaterial, editCourse, editLecture, embeddingComplete, getCourseById, getCourseLecture, getCreatorById, getCreatorCourses, getPublishedCourses, removeCourse, removeLecture } from '../controller/courseController.js';
import isAuth from '../middleware/isAuth.js';
import upload from '../middleware/multer.js'
const courseRouter = express.Router();

courseRouter.post("/create",isAuth, createCourse);
courseRouter.get("/getPublished", getPublishedCourses);
courseRouter.get("/getCreator",isAuth,getCreatorCourses);
// courseRouter.post("/editCourse/:courseId", isAuth, upload.single("thumbnail"),editCourse);

courseRouter.post(
  "/editCourse/:courseId",
  isAuth,
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "studyMaterial", maxCount: 1 }
  ]),
  editCourse
);

courseRouter.get("/getcourse/:courseId",isAuth,getCourseById);
courseRouter.delete("/remove/:courseId",isAuth,removeCourse);


courseRouter.post("/createLecture/:courseId", isAuth, createLecture);
courseRouter.get("/courseLecture/:courseId", isAuth, getCourseLecture);

courseRouter.post("/editLecture/:lectureId", isAuth, upload.single("videoUrl"),editLecture)

courseRouter.post("/askAI/:courseId", askAI);


courseRouter.post("/embedding-complete", embeddingComplete);
courseRouter.delete("/removeLecture/:lectureId", isAuth, removeLecture);

courseRouter.post("/creator",isAuth,getCreatorById);
courseRouter.post(
      "/deleteMaterial/:courseId",
      deleteStudyMaterial
      )

export default courseRouter;