import express from "express";
import { authorizeRoles , protect} from "../middlewares/auth.middleware.js";
import { getSellerInquiries, markAsRead, sendInquiry } from "../controllers/inquiry.controller.js";

const inquiryRouter = express.Router();


inquiryRouter.route("/").post(protect , authorizeRoles("buyer") ,sendInquiry);
inquiryRouter.route("/seller").get(protect , authorizeRoles("seller"), getSellerInquiries);
inquiryRouter.route("/:id/read").patch(protect , markAsRead);





export default inquiryRouter;
