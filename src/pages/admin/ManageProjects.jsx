import {
  deleteProject,
  getAllProjects,
} from "../../api/projectApi";

import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import StatusBadge from "../../components/common/StatusBadge";

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await getAllProjects();

      setProjects(response.data.content || []);
    } catch {
      setError("Unable to load projects");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete project?")) return;

    await deleteProject(id);

    fetchProjects();
  };

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-gray-900">
        Manage Projects
      </h1>

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-gray-900">
                  {project.title}
                </h2>

                <p className="mt-3 text-sm text-gray-500">
                  {project.description}
                </p>
              </div>

              <StatusBadge status={project.status} />
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">
                  Budget
                </p>

                <h3 className="text-lg font-black text-orange-600">
                  ₹{project.budget}
                </h3>
              </div>

              <button
                onClick={() => handleDelete(project.id)}
                className="rounded-xl bg-red-500 px-5 py-2 text-sm font-bold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageProjects;