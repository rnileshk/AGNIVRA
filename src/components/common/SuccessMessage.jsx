import React from "react";
import { CheckCircle2 } from "lucide-react";

const SuccessMessage = ({
  message = "Success",
}) => {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700 shadow-sm">
      <CheckCircle2 size={22} />

      <p className="text-sm font-medium">
        {message}
      </p>
    </div>
  );
};

export default SuccessMessage;