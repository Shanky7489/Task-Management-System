import React, { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import UserTaskTable from "../components/UserTaskTable";
import { useAuth } from "../context/AuthContext";

const UserDashboard = () => {
  const { logoutUser } = useAuth();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // get user info from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  return (
    <div className="bg-gray-800 h-[100vh]">
      <div className="flex justify-between items-center bg-red-500 p-4">
        <div className="flex justify-start gap-2 items-center text-white p-2">
          <div>
            <FaUserCircle className="text-4xl" />
          </div>
          <div>
            <h1 className="font-bold">
              {user ? `Hello, ${user.name}` : "Hello"}
            </h1>
            <p>{user ? user.email : "example@email.com"}</p>
          </div>
        </div>
        <button
          onClick={logoutUser}
          className="bg-white hover:bg-amber-200 duration-200 p-2 w-[150px] rounded font-bold text-red-600 cursor-pointer"
        >
          Logout
        </button>
      </div>

      <div>
        <UserTaskTable />
      </div>
    </div>
  );
};

export default UserDashboard;
