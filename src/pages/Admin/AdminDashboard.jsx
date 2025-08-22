import React, { useState } from "react";
import AddPropertyForm from "./AddProduct";
import AdminUserList from "./AdminUserList";

const AdminDashboard = () => {
  const [activePage, setActivePage] = useState("add-property");
  let isAdmin = false; 
  if (localStorage.getItem("user")) {
    const user = JSON.parse(localStorage.getItem("user"));
    isAdmin = user.role === "admin";
  }

  return isAdmin && (
    <div className="flex h-screen w-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-800 text-white hidden md:flex flex-col p-6">
        <h1 className="text-2xl font-bold mb-10">Admin Panel</h1>
        <p className="text-sm text-gray-200">Welcome, Admin</p>
      </aside>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col bg-gray-100">
        {/* Top Nav */}
        <div className="bg-white shadow px-6 py-4 flex justify-center items-center gap-4 flex-wrap">
          <button
            onClick={() => setActivePage("add-property")}
            className={`px-4 py-2 rounded-md font-semibold ${
              activePage === "add-property"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-blue-100"
            }`}
          >
            Add Property
          </button>
          <button
            onClick={() => setActivePage("user-list")}
            className={`px-4 py-2 rounded-md font-semibold ${
              activePage === "user-list"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-blue-100"
            }`}
          >
            View Users
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {activePage === "add-property" && <AddPropertyForm />}
          {activePage === "user-list" && <AdminUserList />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
