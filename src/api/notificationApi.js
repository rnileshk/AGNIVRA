import axiosInstance from "./axiosInstance";

export const getNotifications = async (
  email,
  page = 0,
  size = 10
) => {
  const response = await axiosInstance.get(
    "/api/notifications",
    {
      params: {
        email,
        page,
        size,
      },
    }
  );

  return response.data;
};

export const getUnreadCount = async (email) => {
  const response = await axiosInstance.get(
    "/api/notifications/unread-count",
    {
      params: {
        email,
      },
    }
  );

  return response.data;
};

export const markNotificationAsRead = async (
  id
) => {
  const response = await axiosInstance.patch(
    `/api/notifications/${id}/read`
  );

  return response.data;
};