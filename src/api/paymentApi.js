import axiosInstance from "./axiosInstance";

export const createPayment = async (data) => {
  const response = await axiosInstance.post(
    "/api/admin/payments",
    data
  );

  return response.data;
};

export const getAllPayments = async (
  page = 0,
  size = 10,
  status = ""
) => {
  const response = await axiosInstance.get(
    "/api/admin/payments",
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

export const getPaymentById = async (id) => {
  const response = await axiosInstance.get(
    `/api/admin/payments/${id}`
  );

  return response.data;
};

export const updatePaymentStatus = async (
  id,
  status
) => {
  const response = await axiosInstance.patch(
    `/api/admin/payments/${id}/status`,
    null,
    {
      params: {
        status,
      },
    }
  );

  return response.data;
};

export const deletePayment = async (id) => {
  const response = await axiosInstance.delete(
    `/api/admin/payments/${id}`
  );

  return response.data;
};