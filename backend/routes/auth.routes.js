import express from 'express';
import { login, register, getMe, verifyEmail, forgotPassword, resetPassword } from '../controllers/auth.controller.js';
import { protect } from '../middlewares/auth.middleware.js';



const authRouter = express.Router();

authRouter.route("/register").post(register);
authRouter.route("/login").post(login);
authRouter.route("/me").get(protect,getMe);
authRouter.route("/verify-email").post(verifyEmail);
authRouter.route("/forgot-password").post(forgotPassword);
authRouter.route("/resset-password").post(resetPassword);


export default authRouter;