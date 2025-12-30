import Express from "express";
import router from "./system/route.ts";
import morgan from "morgan";
import { connectDatabase } from "./system/database/db.ts";
import cors from "cors";
import { config } from "./system/configs/config.ts";
import cookieParser from "cookie-parser";

const app = Express();

app.use(cookieParser());
app.use(
  cors({
    origin: config.cors.origin,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(Express.json());
app.use(morgan("dev"));

connectDatabase();

app.use("/api/v1", router);

export default app;
