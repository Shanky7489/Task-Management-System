// src/contexts/AuthContext.jsx
import axios from "axios";
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // New: global all users state
  const [storeAllNormalUser, setStoreAllNormalUser] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const savedAdmin = localStorage.getItem("admin");
    const savedAdminToken = localStorage.getItem("adminToken");

    const savedUser = localStorage.getItem("user");
    const savedUserToken = localStorage.getItem("accessToken");

    if (savedAdmin) {
      setUser(JSON.parse(savedAdmin));
      setToken(savedAdminToken);
    } else if (savedUser) {
      setUser(JSON.parse(savedUser));
      setToken(savedUserToken);
    }

    setLoading(false);
    fetchAllNormalUsers();
  }, []);

  const fetchAllNormalUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await axios.get(
        "http://localhost:5000/api/user/getAll-user",
        { withCredentials: true }
      );
      setStoreAllNormalUser(res.data.data);
    } catch (error) {
      setStoreAllNormalUser([]);
      console.error("Error fetching users:", error);
    } finally {
      setUsersLoading(false);
    }
  };

  const login = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem("admin", JSON.stringify(userData));
    localStorage.setItem("adminToken", tokenData);
    if (userData.role === "ADMIN") navigate("/admin");
    else navigate("/");
    fetchAllNormalUsers();
  };

  const loginUser = (userData, tokens) => {
    setUser(userData);
    setToken(tokens.accessToken);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("accessToken", tokens.accessToken);

    if (userData.role === "USER") navigate("/userdashboard");
    // else navigate("/userdashboard");
  };

  const logout = async () => {
    try {
      await axios.get("http://localhost:5000/api/admin/logout-admin", {
        withCredentials: true,
      });
    } catch (error) {
      console.log("Logout API Error:", error);
    }
    setUser(null);
    setToken(null);
    localStorage.removeItem("admin");
    localStorage.removeItem("adminToken");
    // localStorage.removeItem("user");
    // localStorage.removeItem("accessToken");
    // setUsers([]);
    navigate("/adminlogin");
  };
  const logoutUser = async () => {
    try {
      await axios.get("http://localhost:5000/api/user/logout-user", {
        withCredentials: true,
      });
    } catch (error) {
      console.log("Logout API Error:", error);
    }
    setUser(null);
    setToken(null);

    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    // setUsers([]);
    navigate("/userlogin");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        loading,
        storeAllNormalUser,
        usersLoading,
        fetchAllNormalUsers,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
