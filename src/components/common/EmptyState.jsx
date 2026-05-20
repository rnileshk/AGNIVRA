import React from "react";
import { Inbox } from "lucide-react";

const EmptyState = ({
  title = "No Data Found",
  subtitle = "Nothing available here yet.",
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
      <div className="mb-4 rounded-full bg-orange-100 p-4 text-orange-500">
        <Inbox size={36} />
      </div>

      <h2 className="text-lg font-semibold text-gray-800">
        {title}
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        {subtitle}
      </p>
    </div>
  );
};

export default EmptyState;