import React from "react";
import { AlertTriangle } from "lucide-react";

const ErrorMessage = ({
  message = "Something went wrong",
}) => {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 shadow-sm">
      <AlertTriangle size={22} />

      <p className="text-sm font-medium">
        {message}
      </p>
    </div>
  );
};

export default ErrorMessage;