import React from "react";
import { Clock3 } from "lucide-react";

const RecentActivityCard = ({
  title,
  activities = [],
}) => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-orange-100 p-3 text-orange-500">
          <Clock3 size={22} />
        </div>

        <h2 className="text-xl font-bold text-gray-800">
          {title}
        </h2>
      </div>

      <div className="space-y-4">
        {activities.length > 0 ? (
          activities.map((activity, index) => (
            <div
              key={index}
              className="flex items-start gap-4 rounded-2xl border border-gray-100 p-4 transition hover:border-orange-200 hover:bg-orange-50"
            >
              <div className="mt-1 h-3 w-3 rounded-full bg-orange-500"></div>

              <div>
                <p className="text-sm font-medium text-gray-800">
                  {activity.title}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {activity.time}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
            No recent activity found.
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivityCard;