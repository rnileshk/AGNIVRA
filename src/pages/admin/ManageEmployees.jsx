import React, { useEffect, useState } from "react";
import {
  deleteEmployee,
  getAllEmployees,
} from "../../api/employeeApi";

import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import StatusBadge from "../../components/common/StatusBadge";

const ManageEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await getAllEmployees();

      setEmployees(response.data.content || []);
    } catch {
      setError("Unable to load employees");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete employee?")) return;

    await deleteEmployee(id);

    fetchEmployees();
  };

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-gray-900">
        Manage Employees
      </h1>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-6 py-4">Employee ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id} className="border-t">
                  <td className="px-6 py-4">
                    {employee.employeeId}
                  </td>

                  <td className="px-6 py-4">
                    {employee.fullName}
                  </td>

                  <td className="px-6 py-4">
                    {employee.department}
                  </td>

                  <td className="px-6 py-4">
                    {employee.role}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={employee.status} />
                  </td>

                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDelete(employee.id)}
                      className="rounded-xl bg-red-500 px-4 py-2 text-xs font-bold text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageEmployees;