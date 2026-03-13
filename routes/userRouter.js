import { getCurrentUser, purchaseCourse, updateProfile } from "../controller/userController.js";
import express from "express";
import isAuth from "../middleware/isAuth.js";
import upload from "../middleware/multer.js";
import uploadOnCloudinary from "../config/cloudinary.js";
const userRouter = express.Router();

userRouter.get("/getCurrentUser", isAuth, getCurrentUser);
userRouter.post("/profile",isAuth,upload.single("photoUrl"),updateProfile)
userRouter.post("/purchase",purchaseCourse);


export default userRouter;
