import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext"; // 👈 import context

const Login = () => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/login-admin",
        formData,
        { withCredentials: true }
      );
      console.log(res.data);

      if (res.data.success) {
        toast.success(res.data.message);

        // Save user & token in context & localStorage
        login(res.data.data, res.data.adminToken);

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
        <h1 className="text-3xl font-bold text-blue-600 text-center mt-5">
          Admin Login
        </h1>
        <hr className="m-4 text-gray-700" />
        <form onSubmit={submitHandler}>
          <div className="my-5 flex flex-col gap-5 items-center justify-center">
            <div className="grid gap-3">
              <label htmlFor="email" className="text-gray-500">
                Email
              </label>
              <input
                id="email"
                type="text"
                required
                name="email"
                value={formData.email}
                onChange={changeHandler}
                className="border border-gray-800 shadow-md focus:border-gray-700 w-md p-2 rounded-md"
              />
            </div>
            <div className="grid gap-3">
              <label htmlFor="password" className="text-gray-500">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                name="password"
                value={formData.password}
                onChange={changeHandler}
                className="border border-gray-800 shadow-md focus:border-gray-700 w-md p-2 rounded-md"
              />
            </div>
            <p className="text-center text-sm text-gray-600">
              Switch user account{" "}
              <Link to="/userlogin" className="text-blue-600 cursor-pointer">
                User
              </Link>
            </p>
            <button
              type="submit"
              className="w-md bg-blue-700 p-2 rounded-md font-bold my-4 cursor-pointer hover:bg-blue-800 duration-300"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
