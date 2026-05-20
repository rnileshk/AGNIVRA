import React from "react";

const StatsGrid = ({ children }) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {children}
    </div>
  );
};

export default StatsGrid;