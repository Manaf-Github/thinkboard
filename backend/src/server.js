import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import notesRoutes from "./routes/notesRoutes.js";
import rateLimiter from "./middleware/rateLimiter.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors(
    {
        origin:"http://localhost:5173",
    }
));

app.use(express.json());//middleware

app.use(rateLimiter);

//app.use((req,res,next) => {
//    console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//    next();
//});//middleware which tells what happend right after request and reponse


app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server Started on PORT:",PORT);
    });
});