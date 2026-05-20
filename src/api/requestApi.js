import axiosInstance from "./axiosInstance";

export const createProjectRequest = async (data) => {
  const response = await axiosInstance.post(
    "/api/project-requests",
    data
  );

  return response.data;
};

export const trackProjectRequest = async (requestId) => {
  const response = await axiosInstance.get(
    `/api/project-requests/track/${requestId}`
  );

  return response.data;
};

export const getAllRequests = async (
  page = 0,
  size = 10,
  status = ""
) => {
  const response = await axiosInstance.get(
    "/api/admin/requests",
    {
      params: {
        page,
        size,
        status: status || undefined,
      },
    }
  );

  return response.data;
};

export const getRequestById = async (id) => {
  const response = await axiosInstance.get(
    `/api/admin/requests/${id}`
  );

  return response.data;
};

export const acceptRequest = async (
  id,
  adminNote
) => {
  const response = await axiosInstance.put(
    `/api/admin/requests/${id}/accept`,
    null,
    {
      params: {
        adminNote,
      },
    }
  );

  return response.data;
};

export const rejectRequest = async (
  id,
  adminNote
) => {
  const response = await axiosInstance.put(
    `/api/admin/requests/${id}/reject`,
    null,
    {
      params: {
        adminNote,
      },
    }
  );

  return response.data;
};

export const updateRequestStatus = async (
  id,
  data
) => {
  const response = await axiosInstance.patch(
    `/api/admin/requests/${id}/status`,
    data
  );

  return response.data;
};

export const deleteRequest = async (id) => {
  const response = await axiosInstance.delete(
    `/api/admin/requests/${id}`
  );

  return response.data;
};