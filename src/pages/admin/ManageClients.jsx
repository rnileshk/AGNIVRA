import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import EmptyState from "../../components/common/EmptyState";

import {
  Mail,
  Phone,
  Building2,
  CalendarDays,
  Search,
  Trash2,
} from "lucide-react";

const ManageClients = () => {
  const [clients, setClients] = useState([]);

  const [filteredClients, setFilteredClients] =
    useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchClients();
  }, []);

  useEffect(() => {
    handleSearch(search);
  }, [search, clients]);

  const fetchClients = async () => {
    try {
      setLoading(true);

      const response = await axiosInstance.get(
        "/api/admin/clients"
      );

      const data =
        response?.data?.data?.content ||
        response?.data?.data ||
        [];

      setClients(data);

      setFilteredClients(data);

      setError("");
    } catch (err) {
      console.error(err);

      setError("Unable to load clients");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value) => {
    setSearch(value);

    if (!value.trim()) {
      setFilteredClients(clients);
      return;
    }

    const keyword = value.toLowerCase();

    const filtered = clients.filter(
      (client) =>
        client?.name
          ?.toLowerCase()
          ?.includes(keyword) ||
        client?.email
          ?.toLowerCase()
          ?.includes(keyword) ||
        client?.companyName
          ?.toLowerCase()
          ?.includes(keyword)
    );

    setFilteredClients(filtered);
  };

  const handleDeleteClient = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this client?"
    );

    if (!confirmDelete) return;

    try {
      await axiosInstance.delete(
        `/api/admin/clients/${id}`
      );

      fetchClients();
    } catch (err) {
      console.error(err);

      alert("Unable to delete client");
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900">
            Manage Clients
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            View and manage all registered clients.
          </p>
        </div>

        <div className="relative w-full lg:w-[350px]">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search clients..."
            value={search}
            onChange={(e) =>
              handleSearch(e.target.value)
            }
            className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
          />
        </div>
      </div>

      {filteredClients.length === 0 ? (
        <EmptyState
          title="No Clients Found"
          subtitle="No client records available."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="group rounded-3xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-gray-900">
                    {client.name}
                  </h2>

                  <p className="mt-1 text-sm font-medium text-orange-600">
                    {client.companyName ||
                      "No Company"}
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleDeleteClient(client.id)
                  }
                  className="rounded-xl bg-red-50 p-2 text-red-500 transition hover:bg-red-500 hover:text-white"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail
                    size={18}
                    className="text-orange-500"
                  />

                  <span>{client.email}</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Phone
                    size={18}
                    className="text-orange-500"
                  />

                  <span>{client.phone}</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Building2
                    size={18}
                    className="text-orange-500"
                  />

                  <span>
                    {client.companyName ||
                      "Individual Client"}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <CalendarDays
                    size={18}
                    className="text-orange-500"
                  />

                  <span>
                    Joined{" "}
                    {new Date(
                      client.createdAt
                    ).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-orange-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
                  Client ID
                </p>

                <h3 className="mt-1 text-sm font-black text-gray-900">
                  #{client.id}
                </h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageClients;