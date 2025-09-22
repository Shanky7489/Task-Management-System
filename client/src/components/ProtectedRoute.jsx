// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ role, children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/userlogin" />;

  if (role === "admin" && user.role !== "ADMIN")
    return <Navigate to="/adminlogin" />;
  if (role === "user" && user.role !== "USER")
    return <Navigate to="/userlogin" />;

  return children;
};

export default ProtectedRoute;
