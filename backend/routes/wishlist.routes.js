import express from "express";
import { addWishlist, getWishlist, removeWishlist } from "../controllers/wishlist.controller.js";
import {protect} from "../middlewares/auth.middleware.js";

const wishlistRouter = express.Router();

wishlistRouter.route("/:propertyId").post(protect , addWishlist);
wishlistRouter.route("/").get(protect , getWishlist);
wishlistRouter.route("/:propertId").delete(protect , removeWishlist);


export default wishlistRouter;
