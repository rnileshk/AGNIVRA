import React from "react";

const TableLoader = () => {
  return (
    <div className="space-y-3">
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className="h-14 animate-pulse rounded-xl bg-gray-200"
        />
      ))}
    </div>
  );
};

export default TableLoader;