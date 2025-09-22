import React, { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

const AdminLayout = () => {
  const { logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Function for NavLink class
  const navLinkClass = ({ isActive }) =>
    `p-2 rounded hover:bg-blue-500 duration-200 ${
      isActive ? "bg-blue-600 font-bold" : "bg-gray-500"
    }`;

  return (
    <div className="flex min-h-screen relative">
      {/* Mobile top bar */}
      <div className="bg-gray-800 text-white flex justify-between items-center p-4 md:hidden fixed w-full z-30">
        <h2 className="text-xl font-bold">Admin Panel</h2>
        <button onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <IoClose size={25} /> : <FiMenu size={25} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`bg-gray-800 text-white p-5 fixed md:relative top-0 left-0 h-full z-50 w-64 transform transition-transform duration-300
          ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0`}
      >
        <h2 className="text-2xl font-bold mb-6 md:block">Admin Panel</h2>

        <nav className="flex flex-col gap-4 justify-between h-[87vh]">
          <div className="flex flex-col gap-4">
            <NavLink
              to="/admin"
              className={navLinkClass}
              end
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/admin/addtask"
              className={navLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Add Task
            </NavLink>
            <NavLink
              to="/admin/users"
              className={navLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Users
            </NavLink>
          </div>

          <button
            onClick={() => {
              logout();
              setIsMobileMenuOpen(false);
            }}
            className="bg-red-500 mt-5 px-3 py-2 rounded hover:bg-red-600 cursor-pointer"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* Main content */}
      <main className="flex-1 bg-gray-900 p-6 pt-20 md:pt-6 transition-all duration-300">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
