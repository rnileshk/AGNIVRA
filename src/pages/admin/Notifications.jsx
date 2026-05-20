import React, { useEffect, useState } from "react";

import { getNotifications } from "../../api/notificationApi";

import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const response = await getNotifications(user.email);

      setNotifications(response.data.content || []);
    } catch {
      setError("Unable to load notifications");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-gray-900">
        Notifications
      </h1>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-gray-900">
                  {notification.title}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  {notification.message}
                </p>
              </div>

              {!notification.read && (
                <div className="h-3 w-3 rounded-full bg-orange-500"></div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;