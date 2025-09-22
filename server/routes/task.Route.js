import { Router } from "express";

import { isAdmin } from "../middleware/admin.js";
import {
  createTask,
  deleteTask,
  getAllTasksByAdmin,
  getallUserTasks,
  getSingleTaskByAdmin,
  getSingleTaskByUser,
  updateTaskByAdmin,
  updateTaskStatusByUser,
} from "../controllers/task.Controller.js";
import { isUser } from "../middleware/user.Middleware.js";

const taskRouter = Router();

taskRouter.post("/create-task-by-admin", isAdmin, createTask);
taskRouter.get("/getAll-Task-by-admin", isAdmin, getAllTasksByAdmin);
taskRouter.get("/getSingle-Task-by-admin/:id", isAdmin, getSingleTaskByAdmin);
taskRouter.delete("/delete-task-by-admin/:id", isAdmin, deleteTask);
taskRouter.get("/getAll-Task-by-user", isUser, getallUserTasks);
taskRouter.get("/getSingle-task/:id", isUser, getSingleTaskByUser);
taskRouter.put("/update-task-by-user/:id", isUser, updateTaskStatusByUser);
taskRouter.put("/update-task-by-admin/:id", isAdmin, updateTaskByAdmin);
// taskRouter.delete("/delete-userby-admin/:id", isAdmin, deleteUserByAdmin);
// taskRouter.post("/login-user", loginUser);
// taskRouter.get("/logout-user", logoutUser);

export default taskRouter;
