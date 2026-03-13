import express from "express";
import { googleAuth, login, logOut, resetPassword, sendOTP, SignUp, verifyOTP } from "../controller/authController.js";

const authRouter = express.Router();

authRouter.post("/signUp", SignUp);
authRouter.post("/login", login);
authRouter.get("/logOut", logOut);
authRouter.post("/sendotp",sendOTP);
authRouter.post("/verifyotp",verifyOTP);
authRouter.post("/resetpassword",resetPassword);
authRouter.post("/googleauth",googleAuth);

export default authRouter;
