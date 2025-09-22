import jwt from "jsonwebtoken";

// export const generateAdminToken = (adminId) => {
//   return jwt.sign({ id: adminId, role: admin.role }, process.env.SECRET_KEY, {
//     expiresIn: "24h",
//   });
// };
// utils/generateToken.js
// import jwt from "jsonwebtoken";

// 🔹 Access Token
export const generatedAccessToken = (user) => {
  return jwt.sign(
    {
      id: user._id, // ✅ ab user defined hai
      role: user.role,
    },
    process.env.SECRET_KEY,
    { expiresIn: "24h" }
  );
};

// 🔹 Refresh Token
export const generatedRefreshToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.SECRET_KEY,
    { expiresIn: "7d" }
  );
};
