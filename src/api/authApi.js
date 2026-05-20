import axiosInstance from "./axiosInstance";

export const registerUser = async (data) => {
  const response = await axiosInstance.post(
    "/api/auth/register",
    data
  );

  return response.data;
};

export const loginUser = async (data) => {
  const response = await axiosInstance.post(
    "/api/auth/login",
    data
  );

  return response.data;
};

export const forgotPassword = async (email) => {
  const response = await axiosInstance.post(
    "/api/auth/forgot-password",
    { email }
  );

  return response.data;
};

export const verifyOtp = async (data) => {
  const response = await axiosInstance.post(
    "/api/auth/verify-otp",
    data
  );

  return response.data;
};

export const resetPassword = async (data) => {
  const response = await axiosInstance.post(
    "/api/auth/reset-password",
    data
  );

  return response.data;
};

export const getProfile = async () => {
  const response = await axiosInstance.get(
    "/api/auth/profile"
  );

  return response.data;
};