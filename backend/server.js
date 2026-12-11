import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnect } from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import propertyRouter from "./routes/property.routes.js";
import inquiryRouter from "./routes/inquiry.routes.js";
import wishlistRouter from "./routes/wishlist.routes.js";
import contactRouter from "./routes/contact.routes.js";
import adminRouter from "./routes/admin.routes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000 ;


app.use(cors());
app.use(express.json());

app.use("/api/auth",authRouter);
app.use("/api/user",userRouter);
app.use("/api/property",propertyRouter);
app.use("/api/inquiry",inquiryRouter);
app.use("/api/wishlist",wishlistRouter);
app.use("/api/contact", contactRouter);
app.use("/api/admin", adminRouter)

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
    dbConnect();

})

