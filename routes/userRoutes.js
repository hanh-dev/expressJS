import express from "express";
import { SignIn, SignUp } from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.get("/signin", SignIn);
userRouter.get("/signup", SignUp);

export default userRouter;
