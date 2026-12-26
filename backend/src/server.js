import express from "express"
import dotenv from "dotenv"
import cors from "cors"
dotenv.config();

// create app
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// declear port
const port = 2000 || process.env.PORT;


// test route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message:"Mini Social App API is running!!"
    })
})

// server check
app.listen(port, () =>{
    console.log(`Server is runging on port ${port}`);
})