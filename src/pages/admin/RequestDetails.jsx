import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  CheckCircle2,
  Mail,
  Phone,
  XCircle,
} from "lucide-react";

import {
  acceptRequest,
  getRequestById,
  rejectRequest,
  updateRequestStatus,
} from "../../api/requestApi";

import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import StatusBadge from "../../components/common/StatusBadge";

const RequestDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [adminNote, setAdminNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRequest();
  }, [id]);

  const fetchRequest = async () => {
    try {
      setLoading(true);

      const response = await getRequestById(id);
      const data = response?.data;

      setRequest(data);
      setAdminNote(data?.adminNote || "");
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load request details");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async () => {
    try {
      setActionLoading(true);
      await acceptRequest(id, adminNote || "Request accepted");
      fetchRequest();
    } catch (err) {
      console.error(err);
      alert("Unable to accept request");
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    try {
      setActionLoading(true);
      await rejectRequest(id, adminNote || "Request rejected");
      fetchRequest();
    } catch (err) {
      console.error(err);
      alert("Unable to reject request");
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusUpdate = async (status) => {
    try {
      setActionLoading(true);

      await updateRequestStatus(id, {
        status,
        adminNote,
      });

      fetchRequest();
    } catch (err) {
      console.error(err);
      alert("Unable to update status");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate("/admin/requests")}
        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-700 shadow-sm hover:bg-gray-50"
      >
        <ArrowLeft size={18} />
        Back to Requests
      </button>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-bold text-orange-600">
              {request?.requestId}
            </p>

            <h1 className="mt-2 text-3xl font-black text-gray-900">
              {request?.projectTitle}
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-500">
              {request?.description}
            </p>
          </div>

          <StatusBadge status={request?.status} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-gray-900">
              Project Information
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Info label="Service Type" value={request?.serviceType} />
              <Info label="Budget Range" value={request?.budgetRange} />
              <Info label="Timeline" value={request?.timeline} />
              <Info
                label="Submitted"
                value={
                  request?.createdAt
                    ? new Date(request.createdAt).toLocaleString()
                    : "N/A"
                }
              />
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
                Required Features
              </p>

              <p className="mt-2 rounded-2xl bg-gray-50 p-4 text-sm leading-7 text-gray-700">
                {request?.requiredFeatures || "No features mentioned"}
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-gray-900">
              Admin Action
            </h2>

            <textarea
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              rows="4"
              placeholder="Write admin note for client..."
              className="mt-5 w-full rounded-2xl border border-gray-200 p-4 text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
            />

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                disabled={actionLoading}
                onClick={handleAccept}
                className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 text-sm font-bold text-white hover:bg-green-600 disabled:opacity-60"
              >
                <CheckCircle2 size={18} />
                Accept
              </button>

              <button
                disabled={actionLoading}
                onClick={handleReject}
                className="inline-flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 text-sm font-bold text-white hover:bg-red-600 disabled:opacity-60"
              >
                <XCircle size={18} />
                Reject
              </button>

              <button
                disabled={actionLoading}
                onClick={() => handleStatusUpdate("REVIEWING")}
                className="rounded-xl bg-blue-500 px-5 py-3 text-sm font-bold text-white hover:bg-blue-600 disabled:opacity-60"
              >
                Mark Reviewing
              </button>

              <button
                disabled={actionLoading}
                onClick={() => handleStatusUpdate("IN_PROGRESS")}
                className="rounded-xl bg-purple-500 px-5 py-3 text-sm font-bold text-white hover:bg-purple-600 disabled:opacity-60"
              >
                Mark In Progress
              </button>

              <button
                disabled={actionLoading}
                onClick={() => handleStatusUpdate("COMPLETED")}
                className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-bold text-white hover:bg-black disabled:opacity-60"
              >
                Mark Completed
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-gray-900">
            Client Details
          </h2>

          <div className="mt-6 space-y-5">
            <SideInfo icon={<Building2 />} label="Name" value={request?.clientName} />
            <SideInfo icon={<Mail />} label="Email" value={request?.clientEmail} />
            <SideInfo icon={<Phone />} label="Phone" value={request?.clientPhone} />
            <SideInfo
              icon={<Building2 />}
              label="Company"
              value={request?.companyName || "Individual Client"}
            />
            <SideInfo
              icon={<CalendarDays />}
              label="Created At"
              value={
                request?.createdAt
                  ? new Date(request.createdAt).toLocaleDateString()
                  : "N/A"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Info = ({ label, value }) => (
  <div className="rounded-2xl bg-gray-50 p-4">
    <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
      {label}
    </p>
    <p className="mt-2 text-sm font-bold text-gray-800">
      {value || "N/A"}
    </p>
  </div>
);

const SideInfo = ({ icon, label, value }) => (
  <div className="flex gap-3 rounded-2xl bg-orange-50 p-4">
    <div className="text-orange-500">{icon}</div>
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-orange-600">
        {label}
      </p>
      <p className="mt-1 break-all text-sm font-bold text-gray-800">
        {value || "N/A"}
      </p>
    </div>
  </div>
);

export default RequestDetails;