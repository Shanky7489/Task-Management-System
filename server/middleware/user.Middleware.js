import jwt from "jsonwebtoken";

export const isUser = (req, res, next) => {
  try {
    const token =
      req.headers.authorization?.split(" ")[1] || req.cookies?.accessToken;

    if (!token) {
      return res.status(401).json({
        message: "No token provided. User is not logged in",
        error: true,
        success: false,
      });
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    console.log("============>", decoded);
    req.user = decoded;

    if (req.user.role !== "USER") {
      return res.status(403).json({
        message: "Access denied. Users only.",
        error: true,
        success: false,
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
      error,
      success: false,
    });
  }
};
