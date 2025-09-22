import { Router } from "express";
import {
  loginAdmin,
  logoutAdmin,
  registerAdmin,
} from "../controllers/admin.Controller.js";
// import { loginUser } from "../controllers/user.Controller.js";

const adminRouter = Router();

adminRouter.post("/register-admin", registerAdmin);
adminRouter.post("/login-admin", loginAdmin);
adminRouter.get("/logout-admin", logoutAdmin);

export default adminRouter;
