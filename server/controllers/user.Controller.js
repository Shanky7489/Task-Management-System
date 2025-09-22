import UserModel from "../models/user.Model.js";
import bcryptjs from "bcryptjs";
import {
  generatedAccessToken,
  generatedRefreshToken,
} from "../utils/generateToken.js";

// 🔹 Sirf Admin hi naya User create karega
export const createUserByAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Provide name, email and password",
        error: true,
        success: false,
      });
    }

    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.json({
        message: "User already exists with this email",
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
      role: "USER", // fixed role → always user
    };

    const newUser = new UserModel(payload);
    const save = await newUser.save();

    return res.status(201).json({
      message: "User created successfully by admin",
      error: false,
      success: true,
      data: save,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error while creating user",
      error,
      success: false,
    });
    console.log(error);
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Provide email , password",
        error: true,
        success: false,
      });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not registered",
        error: true,
        success: false,
      });
    }

    const checkPassword = await bcryptjs.compare(password, user.password);
    if (!checkPassword) {
      return res.status(401).json({
        message: "Invalid password",
        error: true,
        success: false,
      });
    }

    const accessToken = generatedAccessToken(user);
    const refreshToken = generatedRefreshToken(user);

    await UserModel.findByIdAndUpdate(user._id, {
      last_login_date: new Date(),
    });

    const CookiesOption = {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    };

    res.cookie("accessToken", accessToken, CookiesOption);
    res.cookie("refreshToken", refreshToken, CookiesOption);

    return res.status(200).json({
      message: "Login Successfully",
      error: false,
      success: true,
      data: { accessToken, refreshToken },
      getEX: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message || "Server error",
      error: true,
      success: false,
    });
  }
};

// 🔹 User Logout Controller
export const logoutUser = async (req, res) => {
  try {
    const CookiesOption = {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    };

    // Clear cookies
    res.clearCookie("accessToken", CookiesOption);
    res.clearCookie("refreshToken", CookiesOption);

    return res.status(200).json({
      message: "Logout Successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message || "Server error while logout",
      error: true,
      success: false,
    });
  }
};

export const deleteUserByAdmin = async (req, res) => {
  try {
    const { id } = req.params; // user id from URL params

    // Check if user exists
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        error: true,
        success: false,
      });
    }

    const data = await UserModel.findByIdAndDelete(id);

    return res.status(200).json({
      message: "User deleted successfully",
      error: false,
      success: true,
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error deleting user",
      error: error.message,
      success: false,
    });
  }
};

// controllers/adminController.js


export const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find({ role: "USER" }).select("-password -refresh_token");

    return res.status(200).json({
      message: "All users fetched successfully",
      success: true,
      error: false,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching users",
      success: false,
      error: error.message,
    });
  }
};

