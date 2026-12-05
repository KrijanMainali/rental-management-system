import express from "express";
import { addProperty, deleteProperty, getAllProperties, getMyProperties, getPropertyCounts, getPropertyDetails, getSellerDashboard, updateProperty, updatePropertyStatus } from "../controllers/property.controller.js";
import { authorizeRoles, protect } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";


const propertyRouter = express.Router();

propertyRouter.route("/").get(getAllProperties);
propertyRouter.route("/").post(protect, authorizeRoles("seller"), upload.array("images" , 10), addProperty);
propertyRouter.route("/my").get(protect , authorizeRoles("seller"), getMyProperties);
propertyRouter.route("/:id").put(protect, authorizeRoles("seller") , upload.array("images" , 10), updateProperty);
propertyRouter.route("/:id").delete(protect, authorizeRoles("seller"), deleteProperty);
propertyRouter.patch("/:id/status", protect , authorizeRoles("seller"), updatePropertyStatus);
propertyRouter.route("/counts").get(getPropertyCounts);
propertyRouter.route("/:id").get(getPropertyDetails);
propertyRouter.route("/seller/dashboard").get( protect , authorizeRoles("seller"), getSellerDashboard);


export default propertyRouter;