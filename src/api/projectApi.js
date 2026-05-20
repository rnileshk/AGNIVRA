import axiosInstance from "./axiosInstance";

export const getAllProjects = async (
  page = 0,
  size = 10
) => {
  const response = await axiosInstance.get(
    "/api/admin/projects",
    {
      params: {
        page,
        size,
      },
    }
  );

  return response.data;
};

export const getProjectById = async (id) => {
  const response = await axiosInstance.get(
    `/api/admin/projects/${id}`
  );

  return response.data;
};

export const createProject = async (data) => {
  const response = await axiosInstance.post(
    "/api/admin/projects",
    data
  );

  return response.data;
};

export const updateProject = async (
  id,
  data
) => {
  const response = await axiosInstance.put(
    `/api/admin/projects/${id}`,
    data
  );

  return response.data;
};

export const deleteProject = async (id) => {
  const response = await axiosInstance.delete(
    `/api/admin/projects/${id}`
  );

  return response.data;
};

export const updateProjectStatus = async (
  id,
  status
) => {
  const response = await axiosInstance.patch(
    `/api/admin/projects/${id}/status`,
    {
      status,
    }
  );

  return response.data;
};

export const assignEmployee = async (
  projectId,
  employeeId
) => {
  const response = await axiosInstance.post(
    `/api/admin/projects/${projectId}/assign`,
    {
      employeeId,
    }
  );

  return response.data;
};