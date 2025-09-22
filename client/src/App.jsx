import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { ToastContainer } from "react-toastify";
import AdminLayout from "./layouts/AdminLayout";
import User from "./pages/User";
import AddTask from "./components/AddTask";
import UserLogin from "./pages/UserLogin";
import UserDashboard from "./pages/Userdashboard";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/adminlogin" element={<Login />} />
        <Route path="/userlogin" element={<UserLogin />} />

        {/* Protected admin routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {/* Child routes render inside <Outlet /> of AdminLayout */}
          <Route index element={<AdminDashboard />} />
          <Route path="addtask" element={<AddTask />} />
          <Route path="users" element={<User />} />
        </Route>

        <Route
          path="/userdashboard"
          element={
            <ProtectedRoute role="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* fallback */}

        <Route path="*" element={<UserLogin />} />
      </Routes>

      <ToastContainer />
    </div>
  );
};

export default App;
