import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  FolderKanban,
  CreditCard,
  Building2,
  Bell,
  FileClock,
  X,
} from "lucide-react";

const AdminSidebar = ({ open, onClose }) => {
  const links = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Requests",
      path: "/admin/requests",
      icon: <ClipboardList size={20} />,
    },
    {
      name: "Employees",
      path: "/admin/employees",
      icon: <Users size={20} />,
    },
    {
      name: "Projects",
      path: "/admin/projects",
      icon: <FolderKanban size={20} />,
    },
    {
      name: "Payments",
      path: "/admin/payments",
      icon: <CreditCard size={20} />,
    },
    {
      name: "Clients",
      path: "/admin/clients",
      icon: <Building2 size={20} />,
    },
    {
      name: "Notifications",
      path: "/admin/notifications",
      icon: <Bell size={20} />,
    },
    {
      name: "Audit Logs",
      path: "/admin/audit-logs",
      icon: <FileClock size={20} />,
    },
  ];

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition md:hidden ${
          open ? "block" : "hidden"
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-72 bg-gray-950 text-white shadow-2xl transition-transform duration-300 md:sticky md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h2 className="text-xl font-black">Agnivra</h2>
            <p className="text-xs text-orange-400">Admin Panel</p>
          </div>

          <button onClick={onClose} className="md:hidden">
            <X />
          </button>
        </div>

        <nav className="space-y-2 p-4">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {link.icon}
              {link.name}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default AdminSidebar;