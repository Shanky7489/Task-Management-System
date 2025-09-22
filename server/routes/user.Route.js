import { Router } from "express";
import {
  createUserByAdmin,
  deleteUserByAdmin,
  getAllUsers,
  loginUser,
  logoutUser,
} from "../controllers/user.Controller.js";
import { isAdmin } from "../middleware/admin.js";

const userRouter = Router();

userRouter.post("/register-userby-admin", isAdmin, createUserByAdmin);
userRouter.delete("/delete-userby-admin/:id", isAdmin, deleteUserByAdmin);
userRouter.post("/login-user", loginUser);
userRouter.get("/logout-user", logoutUser);
userRouter.get("/getAll-user", isAdmin, getAllUsers);

export default userRouter;
