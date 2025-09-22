// src/components/UserTable.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { IoMdAdd } from "react-icons/io";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
// import { useAuth } from "../contexts/AuthContext";

const UserTable = () => {
  const { storeAllNormalUser, usersLoading, fetchAllNormalUsers } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Optionally refresh users when opening the table
  useEffect(() => {
    fetchAllNormalUsers();
  }, []);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/register-userby-admin",
        newUser,
        { withCredentials: true }
      );
      if (res.data.success) {
        setNewUser({ name: "", email: "", password: "" });
        setShowForm(false);
        toast.success(res.data.message);
        fetchAllNormalUsers(); // Refresh user list globally
      }
    } catch (error) {
      console.log("Error adding user:", error);
    }
  };

  if (usersLoading) return <p className="text-center py-4">Loading users...</p>;

  return (
    <div className="p-6">
      <div className="flex items-start justify-between">
        <h2 className="text-2xl font-bold mb-4">All Users</h2>
        <div>
          <button
            onClick={() => setShowForm(true)}
            className="cursor-pointer duration-150 hover:bg-blue-700 bg-blue-600 max-w-xs p-2 w-[170px] rounded flex items-center justify-center font-bold"
          >
            <IoMdAdd className="text-2xl mx-2" />
            <span>Add User</span>
          </button>
        </div>
      </div>
      <table className="table-auto w-full border border-gray-300 shadow-md rounded-lg">
        <thead className="bg-gray-200 text-gray-900">
          <tr>
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Username</th>
            <th className="px-4 py-2 border">Email</th>
            <th className="px-4 py-2 border">Role</th>
            <th className="px-4 py-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {storeAllNormalUser?.length > 0 ? (
            storeAllNormalUser.map((user, index) => (
              <tr
                key={user.id}
                className="hover:bg-gray-800 duration-150 text-center"
              >
                <td className="px-4 py-2 border">{index + 1}</td>
                <td className="px-4 py-2 border">{user.name}</td>
                <td className="px-4 py-2 border">{user.email}</td>
                <td className="px-4 py-2 border font-semibold">{user.role}</td>
                <td className="border px-4 py-2 flex justify-center gap-2">
                  <button className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
                    Edit
                  </button>
                  <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500 border">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {/* Add User Form (Modal) */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/80 bg-opacity-50">
          <div className="bg-white text-gray-700 p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold  text-center">Add New User</h2>
            <hr className="my-2" />
            <form onSubmit={handleAddUser} className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                placeholder="Enter Name"
                value={newUser.name}
                onChange={handleOnChange}
                className="border px-3 py-2 rounded"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={newUser.email}
                onChange={handleOnChange}
                className="border px-3 py-2 rounded"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={newUser.password}
                onChange={handleOnChange}
                className="border px-3 py-2 rounded"
                required
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default UserTable;
