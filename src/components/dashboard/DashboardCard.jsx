import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const DashboardCard = ({
  title,
  value,
  icon,
  color = "from-orange-500 to-red-500",
  link,
  loading = false,
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${color} p-6 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl`}
    >
      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10"></div>

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-white/80">
            {title}
          </p>

          {loading ? (
            <div className="mt-4 h-10 w-24 animate-pulse rounded-lg bg-white/20"></div>
          ) : (
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight">
              {value}
            </h2>
          )}
        </div>

        <div className="rounded-2xl bg-white/15 p-4 backdrop-blur-md">
          {icon}
        </div>
      </div>

      {link && (
        <Link
          to={link}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-md transition hover:bg-white/25"
        >
          View Details

          <ArrowUpRight size={18} />
        </Link>
      )}
    </div>
  );
};

export default DashboardCard;