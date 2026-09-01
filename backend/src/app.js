import express from "express"
import morgan from "morgan"
import authRouter from "./routes/auth.routes.js"
import productRouter from "./routes/product.routes.js";
import errorHandler from "./middelware/errorHandler.js";
import cookieParser from 'cookie-parser'
import cors from 'cors';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { config } from "./config/config.js";


const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(passport.initialize());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))




passport.use(new GoogleStrategy({
    clientID: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    callbackURL: config.GOOGLE_CALLBACK_URL,
}, (accessToken, refreshToken, profile, done) => {
    return done(null, profile);
}));



//Authentication
app.use("/api/auth", authRouter)

// Products
app.use("/api/products", productRouter)


app.use(errorHandler);

export default app