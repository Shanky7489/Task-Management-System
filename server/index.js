import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import adminRouter from "./routes/admin.Route.js";
import userRouter from "./routes/user.Route.js";
import TaskRouter from "./routes/task.Route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
// console.log(process.env.PORT);
connectDB();

app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", // Frontend URL
    credentials: true, // Allow credentials
  })
);
app.get("/", (req, res) => {
  res.send({ message: `server start ${PORT}` });
});
app.use(express.json());
app.use("/api/admin", adminRouter);
app.use("/api/user", userRouter);
app.use("/api/task", TaskRouter);

app.listen(PORT, (req, res) => {
  console.log(`server is running port ${PORT}`);
});
