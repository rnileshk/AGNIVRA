import axiosInstance from "./axiosInstance";

export const createEmployee = async (data) => {
  const response = await axiosInstance.post(
    "/api/admin/employees",
    data
  );

  return response.data;
};

export const getAllEmployees = async (
  page = 0,
  size = 10
) => {
  const response = await axiosInstance.get(
    "/api/admin/employees",
    {
      params: {
        page,
        size,
      },
    }
  );

  return response.data;
};

export const getEmployeeById = async (id) => {
  const response = await axiosInstance.get(
    `/api/admin/employees/${id}`
  );

  return response.data;
};

export const updateEmployee = async (
  id,
  data
) => {
  const response = await axiosInstance.put(
    `/api/admin/employees/${id}`,
    data
  );

  return response.data;
};

export const updateEmployeeStatus = async (
  id,
  data
) => {
  const response = await axiosInstance.patch(
    `/api/admin/employees/${id}/status`,
    data
  );

  return response.data;
};

export const deleteEmployee = async (id) => {
  const response = await axiosInstance.delete(
    `/api/admin/employees/${id}`
  );

  return response.data;
};