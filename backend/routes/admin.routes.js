import express from "express";
import { protect , authorizeRoles } from "../middlewares/auth.middleware.js";
import { blockUser, deleteProperty, deleteUser, getAllProperties, getAllUsers, getDashboardStats, getPendingSellers, viewAllInquiries , approveSeller } from "../controllers/admin.controller.js";

const adminRouter = express.Router();


adminRouter.use(protect , authorizeRoles("admin"));

adminRouter.route("/users").get(getAllUsers);
adminRouter.route("/users/:id/block").patch(blockUser);
adminRouter.route("/users/:id").delete(deleteUser);
adminRouter.route("/properties").get(getAllProperties);
adminRouter.route("/properties/:id").delete(deleteProperty);
adminRouter.route("/inquiries").get(viewAllInquiries);
adminRouter.route("/stats").get(getDashboardStats);
adminRouter.route("/pending-sellers").get(getPendingSellers);
adminRouter.route("/approve-seller/:id").patch(approveSeller);


export default adminRouter;