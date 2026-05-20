import axiosInstance from "./axiosInstance";

export const getAuditLogs = async (
  page = 0,
  size = 10
) => {
  const response = await axiosInstance.get(
    "/api/admin/audit-logs",
    {
      params: {
        page,
        size,
      },
    }
  );

  return response.data;
};