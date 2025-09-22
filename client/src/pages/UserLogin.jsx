// src/pages/UserLogin.jsx
import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const UserLogin = () => {
  const { loginUser } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/login-user",
        formData,
        { withCredentials: true }
      );
      console.log(res);

      if (res.data.success) {
        toast.success(res.data.message);
        loginUser(res.data.getEX, res.data.data.accessToken);
        setFormData({ email: "", password: "" });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
      console.log(error);
    }
  };

  return (
    <div className="flex items-center justify-center w-full h-full p-8">
      <div className="w-full max-w-lg border rounded-lg border-gray-600">
        <h1 className="text-3xl font-bold text-green-600 text-center mt-5">
          User Login
        </h1>
        <hr className="m-4 text-gray-700" />
        <form onSubmit={submitHandler}>
          <div className="my-5 flex flex-col gap-5 items-center justify-center px-2">
            <div className="grid gap-3 w-full">
              <label>Email</label>
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={changeHandler}
                required
                placeholder="Enter gmail"
                className="border p-2 rounded-md w-full"
              />
            </div>
            <div className="grid gap-3 w-full">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={changeHandler}
                required
                placeholder="Enter password"
                className="border p-2 rounded-md w-full"
              />
            </div>
            <p>
              switch to admin account{" "}
              <Link to="/adminlogin" className="text-blue-600">
                Admin Account
              </Link>
            </p>
            <button className="bg-green-700 cursor-pointer font-bold hover:bg-green-800 duration-150  text-white p-2 rounded-md w-full">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserLogin;
