import UserModel from "../models/user.Model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Provide name, email and password",
        error: true,
        success: false,
      });
    }

    const existingAdmin = await UserModel.findOne({ email });

    if (existingAdmin) {
      return res.json({
        message: "Admin already exists with this email",
        error: true,
        success: false,
      });
    }

    const saltValue = await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash(password, saltValue);

    const payload = {
      name,
      email,
      password: hashPassword,
      role: "ADMIN", // fixed role → always admin
    };

    const newAdmin = new UserModel(payload);
    const save = await newAdmin.save();

    return res.status(201).json({
      message: "Admin registered successfully",
      error: false,
      success: true,
      data: save,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error while registering admin",
      error,
      success: false,
    });
    console.log(error);
  }
};

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Provide email and password",
        error: true,
        success: false,
      });
    }

    // Check admin exists
    const admin = await UserModel.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found",
        error: true,
        success: false,
      });
    }

    // Check role
    if (admin.role !== "ADMIN") {
      return res.status(403).json({
        message: "You are not authorized as admin",
        error: true,
        success: false,
      });
    }

    // Check password
    const isMatch = await bcryptjs.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
        error: true,
        success: false,
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.SECRET_KEY,
      { expiresIn: "24h" }
    );

    res.cookie("adminToken", token);

    return res.status(200).json({
      message: "Admin login successful",
      error: false,
      success: true,
      adminToken: token,
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error while login",
      error: true,
      success: false,
    });
    console.log(error);
  }
};

export const logoutAdmin = async (req, res) => {
  try {
    // Agar cookie based auth use kar rahe ho
    res.clearCookie("adminToken");

    return res.status(200).json({
      message: "Admin logged out successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error while logout",
      error,
      success: false,
    });
    console.log(error);
  }
};
