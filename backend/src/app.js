import express from "express"
import morgan from "morgan"
import router from "./routes/auth.routes.js"
import errorHandler from "./middelware/errorHandler.js";

const app = express();
app.use(express.json());
app.use(morgan("dev"));


app.use("/api/auth", router)

app.use(errorHandler);

export default app