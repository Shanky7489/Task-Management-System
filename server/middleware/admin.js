import jwt from "jsonwebtoken";

export const isAdmin = (req, res, next) => {
  try {
    const token =
      req.headers.authorization?.split(" ")[1] || req.cookies?.adminToken;

    if (!token) {
      return res.status(401).json({
        message: "No token provided admin is not login",
        error: true,
        success: false,
      });
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;

    if (req.user.role !== "ADMIN") {
      return res.status(403).json({
        message: "Access denied. Admins only.",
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
