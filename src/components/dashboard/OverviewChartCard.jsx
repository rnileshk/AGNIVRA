import React from "react";

const OverviewChartCard = ({
  title,
  children,
}) => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">
          {title}
        </h2>
      </div>

      <div className="h-[350px] w-full">
        {children}
      </div>
    </div>
  );
};

export default OverviewChartCard;