import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";
import { updateProfile, getPublicProfile , getProfile} from "../controllers/user.controller.js";


const userRouter = express.Router();

userRouter.route("/profile").get(protect,getProfile);
userRouter.route("/profile").put(protect,upload.single("profilePic"), updateProfile);
userRouter.route("/public/:id").get(getPublicProfile);

export default userRouter;