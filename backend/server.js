import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnect } from "./config/db.js";
import authRouter from "./routes/auth.routes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000 ;


app.use(cors());
app.use(express.json());

app.use("/api/auth",authRouter);

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
    dbConnect();

})

