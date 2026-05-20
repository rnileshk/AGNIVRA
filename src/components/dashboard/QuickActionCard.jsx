import React from "react";
import { Link } from "react-router-dom";

const QuickActionCard = ({
  title,
  description,
  icon,
  link,
  buttonText = "Open",
}) => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex items-center gap-4">
        <div className="rounded-2xl bg-orange-100 p-4 text-orange-500">
          {icon}
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-800">
            {title}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {description}
          </p>
        </div>
      </div>

      <Link
        to={link}
        className="inline-flex items-center rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.03]"
      >
        {buttonText}
      </Link>
    </div>
  );
};

export default QuickActionCard;