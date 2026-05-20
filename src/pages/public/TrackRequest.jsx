import React, { useState } from "react";
import { Search } from "lucide-react";
import { trackProjectRequest } from "../../api/requestApi";
import ErrorMessage from "../../components/common/ErrorMessage";
import StatusBadge from "../../components/common/StatusBadge";

const TrackRequest = () => {
  const [requestId, setRequestId] = useState("");
  const [request, setRequest] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setRequest(null);

      const response = await trackProjectRequest(requestId);

      setRequest(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Request not found"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-20">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-black text-gray-900">
          Track Your Request
        </h1>

        <p className="mt-3 text-gray-500">
          Enter your request ID to check current status.
        </p>

        <form
          onSubmit={handleTrack}
          className="mt-8 flex flex-col gap-4 md:flex-row"
        >
          <input
            type="text"
            value={requestId}
            onChange={(e) => setRequestId(e.target.value)}
            required
            placeholder="REQ-2026-0001"
            className="flex-1 rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
          />

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3 text-sm font-black text-white disabled:opacity-60"
          >
            <Search size={18} />
            {loading ? "Tracking..." : "Track"}
          </button>
        </form>

        <div className="mt-8">
          {error && <ErrorMessage message={error} />}

          {request && (
            <div className="rounded-3xl border border-orange-100 bg-orange-50 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-orange-600">
                    {request.requestId}
                  </p>

                  <h2 className="mt-2 text-2xl font-black text-gray-900">
                    {request.projectTitle}
                  </h2>
                </div>

                <StatusBadge status={request.status} />
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <Info label="Client" value={request.clientName} />
                <Info label="Service" value={request.serviceType} />
                <Info label="Budget" value={request.budgetRange} />
                <Info label="Timeline" value={request.timeline} />
              </div>

              {request.adminNote && (
                <div className="mt-6 rounded-2xl bg-white p-4">
                  <p className="text-xs font-bold uppercase text-gray-400">
                    Admin Note
                  </p>

                  <p className="mt-2 text-sm text-gray-700">
                    {request.adminNote}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Info = ({ label, value }) => (
  <div className="rounded-2xl bg-white p-4">
    <p className="text-xs font-bold uppercase text-gray-400">
      {label}
    </p>

    <p className="mt-2 text-sm font-bold text-gray-800">
      {value || "N/A"}
    </p>
  </div>
);

export default TrackRequest;