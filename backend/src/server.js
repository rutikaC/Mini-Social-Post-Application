import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { connectDB } from "./config/db.js ";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js";
dotenv.config();

// create app
const app = express();


// middlewares
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// declear port
const port = 2000 || process.env.PORT;


// test route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message:"Mini Social App API is running!!"
    })
})


// userRoutes

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/post", postRoutes)


// server check
const startServer = async() => {
try {
        await connectDB();
    
        app.listen(port, "0.0.0.0", () =>{
        console.log(`Server is runging on port ${port}`);
    })
} catch (error) {
    console.log("Server Error:", error);
}
}

startServer();