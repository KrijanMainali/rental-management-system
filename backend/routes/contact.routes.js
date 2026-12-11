import express from "express";
import { authorizeRoles, protect } from "../middlewares/auth.middleware.js";
import { createContact, getAllContacts } from "../controllers/contact.controller.js";

const contactRouter = express.Router();

contactRouter.route("/").post(createContact);
contactRouter.route("/").get(protect , authorizeRoles("admin") , getAllContacts);




export default contactRouter;