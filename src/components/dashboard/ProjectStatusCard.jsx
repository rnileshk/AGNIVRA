import React from "react";
import StatusBadge from "../common/StatusBadge";

const ProjectStatusCard = ({
  project,
}) => {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            {project?.title}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {project?.description}
          </p>
        </div>

        <StatusBadge status={project?.status} />
      </div>

      <div className="mt-5 flex flex-wrap gap-3 text-xs text-gray-500">
        <span className="rounded-full bg-gray-100 px-3 py-1">
          Budget: ₹{project?.budget}
        </span>

        <span className="rounded-full bg-gray-100 px-3 py-1">
          Deadline: {project?.deadline}
        </span>
      </div>
    </div>
  );
};

export default ProjectStatusCard;