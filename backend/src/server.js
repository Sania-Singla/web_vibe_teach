import dotenv from "dotenv";
import CookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();
import express from "express";
import {router as user_router} from "./routes/user_router.js";
import {router as order_router} from "./routes/order_router.js";
import {connectMongoDB} from "./mongodb_connect.js";



const app = express();

app.use(express.json()); // to send json responses 
app.use(express.urlencoded({extended:true}));  // to get data from urls 
app.use(CookieParser()); // to get cookies from requests
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,}))

await connectMongoDB();

app.use("/user", user_router);
app.use("/order", order_router);



app.get("/", (req, res) => {return res.json({message:"hello world"})});



app.listen(3000, () => {
    console.log("Server is running on port 3000");
})