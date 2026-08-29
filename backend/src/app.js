import express from "express"
import morgan from "morgan"
import authrouter from "./routes/auth.routes.js"
import errorHandler from "./middelware/errorHandler.js";
import cookieParser from 'cookie-parser'
import cors from 'cors';


const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
   credentials: true
}))

app.use("/api/auth", authrouter)

app.use(errorHandler);

export default app