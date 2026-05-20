import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Users,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  Plus,
  Eye,
} from "lucide-react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/admin";

const sidebarItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "All Requests", icon: FileText },
  { name: "Pending", icon: Clock },
  { name: "Accepted", icon: CheckCircle },
  { name: "Rejected", icon: XCircle },
  { name: "Clients", icon: Users },
  { name: "Reports", icon: BarChart3 },
  { name: "Notifications", icon: Bell },
  { name: "Settings", icon: Settings },
];

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [statsRes, requestsRes] = await Promise.all([
        axios.get(`${API_URL}/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get(`${API_URL}/requests/latest`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setDashboard(statsRes.data);
      setRequests(requestsRes.data);
    } catch (error) {
      console.error("Dashboard load failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "ACCEPTED":
        return "bg-green-500/10 text-green-400";
      case "REJECTED":
        return "bg-red-500/10 text-red-400";
      default:
        return "bg-[#f5a623]/10 text-[#f5a623]";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-[#f5a623]">
        Loading dashboard...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex">
        {/* Sidebar */}
        <aside className="fixed left-0 top-0 hidden h-screen w-[255px] border-r border-[#1c1c1c] bg-[#050505] px-5 py-6 lg:block">
          <img src="/logo.png" alt="Agnivra" className="mb-8 h-12 w-auto" />

          <p className="mb-4 text-[10px] uppercase tracking-widest text-gray-500">
            Admin Panel
          </p>

          <nav className="space-y-2">
            {sidebarItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`flex w-full items-center justify-between rounded-md px-4 py-3 text-[13px] transition ${
                    index === 1
                      ? "bg-[#f5a623]/10 text-[#f5a623]"
                      : "text-gray-300 hover:bg-[#111] hover:text-[#f5a623]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={16} />
                    {item.name}
                  </span>

                  {item.name === "All Requests" && (
                    <span className="rounded bg-[#f5a623]/20 px-2 py-1 text-[10px] text-[#f5a623]">
                      {dashboard?.totalRequests || 0}
                    </span>
                  )}

                  {item.name === "Notifications" && (
                    <span className="rounded bg-[#f5a623]/20 px-2 py-1 text-[10px] text-[#f5a623]">
                      {dashboard?.notifications || 0}
                    </span>
                  )}
                </button>
              );
            })}

            <button className="flex w-full items-center gap-3 rounded-md px-4 py-3 text-[13px] text-gray-300 hover:bg-[#111] hover:text-red-400">
              <LogOut size={16} />
              Logout
            </button>
          </nav>
        </aside>

        {/* Content */}
        <section className="w-full px-4 py-6 lg:ml-[255px] lg:px-8">
          {/* Header */}
          <div className="mb-7 flex items-center justify-between">
            <h1 className="text-[26px] font-semibold">Dashboard</h1>

            <button className="flex items-center gap-2 rounded-md border border-[#b97819] px-4 py-2 text-[12px] text-[#f5a623] hover:bg-[#f5a623] hover:text-black">
              <Plus size={15} />
              New Request
            </button>
          </div>

          {/* Cards */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <DashboardCard
              icon={FileText}
              label="Total Requests"
              value={dashboard?.totalRequests}
              color="text-[#f5a623]"
            />

            <DashboardCard
              icon={Clock}
              label="Pending"
              value={dashboard?.pendingRequests}
              color="text-[#f5a623]"
            />

            <DashboardCard
              icon={CheckCircle}
              label="Accepted"
              value={dashboard?.acceptedRequests}
              color="text-green-400"
            />

            <DashboardCard
              icon={XCircle}
              label="Rejected"
              value={dashboard?.rejectedRequests}
              color="text-red-400"
            />
          </div>

          {/* Latest Requests */}
          <div className="mt-6 rounded-md border border-[#1f1f1f] bg-[#080808]">
            <div className="border-b border-[#1f1f1f] px-5 py-4">
              <h2 className="text-[16px] font-semibold">Latest Requests</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-[13px]">
                <thead className="text-gray-400">
                  <tr className="border-b border-[#1f1f1f]">
                    <th className="px-5 py-4 font-medium">ID</th>
                    <th className="px-5 py-4 font-medium">Project Title</th>
                    <th className="px-5 py-4 font-medium">Client Name</th>
                    <th className="px-5 py-4 font-medium">Date</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 font-medium">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {requests.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-5 py-8 text-center text-gray-500">
                        No requests found
                      </td>
                    </tr>
                  ) : (
                    requests.map((req) => (
                      <tr
                        key={req.id}
                        className="border-b border-[#151515] text-gray-300 hover:bg-[#111]"
                      >
                        <td className="px-5 py-4">{req.requestId}</td>
                        <td className="px-5 py-4">{req.projectTitle}</td>
                        <td className="px-5 py-4">{req.fullName}</td>
                        <td className="px-5 py-4">
                          {new Date(req.createdAt).toLocaleString()}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded px-2 py-1 text-[11px] ${getStatusClass(
                              req.status
                            )}`}
                          >
                            {req.status}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <button className="flex items-center gap-1 text-[#f5a623] hover:underline">
                            <Eye size={14} />
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end px-5 py-4">
              <button className="text-[13px] text-[#f5a623] hover:underline">
                View All Requests →
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

const DashboardCard = ({ icon: Icon, label, value, color }) => {
  return (
    <div className="rounded-md border border-[#1f1f1f] bg-[#090909] p-5">
      <div className="flex items-center gap-4">
        <Icon size={28} className={color} strokeWidth={1.7} />

        <div>
          <p className="text-[12px] text-gray-400">{label}</p>
          <h3 className="mt-1 text-[28px] font-semibold text-white">
            {value ?? 0}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;