import React from "react";
import { Menu, LogOut, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminTopbar = ({ onMenuClick }) => {
  const navigate = useNavigate();

  let user = null;

  try {
    const storedUser = localStorage.getItem("user");
    user =
      storedUser && storedUser !== "undefined"
        ? JSON.parse(storedUser)
        : null;
  } catch {
    localStorage.removeItem("user");
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 px-4 py-4 backdrop-blur-xl md:px-8">
      <div className="flex items-center justify-between">
        <button
          onClick={onMenuClick}
          className="rounded-xl border border-gray-200 p-2 text-gray-700 md:hidden"
        >
          <Menu />
        </button>

        <div>
          <h1 className="text-lg font-black text-gray-900">
            Admin Workspace
          </h1>
          <p className="text-xs text-gray-500">
            Manage requests, projects, payments and people.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-2xl bg-orange-50 px-4 py-2 text-sm font-semibold text-gray-700 sm:flex">
            <UserCircle size={20} className="text-orange-500" />
            {user?.fullName || user?.email || "Admin"}
          </div>

          <button
            onClick={handleLogout}
            className="rounded-xl bg-gray-950 p-2.5 text-white transition hover:bg-red-600"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminTopbar;