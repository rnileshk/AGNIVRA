import React, { useEffect, useState } from "react";
import {
  acceptRequest,
  deleteRequest,
  getAllRequests,
  rejectRequest,
} from "../../api/requestApi";

import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import StatusBadge from "../../components/common/StatusBadge";
import EmptyState from "../../components/common/EmptyState";
import ConfirmDialog from "../../components/common/ConfirmDialog";

const ManageRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);

      const response = await getAllRequests();

      setRequests(response.data.content || []);
    } catch (err) {
      setError("Unable to load requests");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (id) => {
    await acceptRequest(id, "Accepted by admin");
    fetchRequests();
  };

  const handleReject = async (id) => {
    await rejectRequest(id, "Rejected by admin");
    fetchRequests();
  };

  const handleDelete = async () => {
    try {
      await deleteRequest(deleteId);

      setDeleteId(null);

      fetchRequests();
    } catch {
      alert("Delete failed");
    }
  };

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-gray-900">
          Manage Requests
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Review and manage all project requests.
        </p>
      </div>

      {requests.length === 0 ? (
        <EmptyState title="No Requests Found" />
      ) : (
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-left text-gray-700">
                <tr>
                  <th className="px-6 py-4">Request ID</th>
                  <th className="px-6 py-4">Client</th>
                  <th className="px-6 py-4">Project</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-t border-gray-100"
                  >
                    <td className="px-6 py-4 font-semibold">
                      {request.requestId}
                    </td>

                    <td className="px-6 py-4">
                      {request.clientName}
                    </td>

                    <td className="px-6 py-4">
                      {request.projectTitle}
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={request.status} />
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleAccept(request.id)}
                          className="rounded-xl bg-green-500 px-4 py-2 text-xs font-bold text-white"
                        >
                          Accept
                        </button>

                        <button
                          onClick={() => handleReject(request.id)}
                          className="rounded-xl bg-yellow-500 px-4 py-2 text-xs font-bold text-white"
                        >
                          Reject
                        </button>

                        <button
                          onClick={() => setDeleteId(request.id)}
                          className="rounded-xl bg-red-500 px-4 py-2 text-xs font-bold text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Request"
        message="Are you sure you want to delete this request?"
        onCancel={() => setDeleteId(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default ManageRequests;