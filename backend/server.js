import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.Routes.js";
import BlogRoutes from "./routes/blog.routes.js";

dotenv.config()
connectDB()

const app = express();

app.use(cors());
app.use(express.json())
app.use("/api/auth",authRoutes)
app.use("/api/blogs",BlogRoutes)

app.get("/",(req,res)=>{
    res.send("api running")
});

app.listen(5000,()=>{
    console.log("Server running")
})