import React from "react";

const Loader = ({
  text = "Loading...",
  fullScreen = true,
}) => {
  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? "min-h-screen" : "py-10"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-orange-500 border-t-transparent"></div>

        <p className="text-sm font-medium text-gray-600">
          {text}
        </p>
      </div>
    </div>
  );
};

export default Loader;