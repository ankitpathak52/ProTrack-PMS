import {
  Trash2,
  Calendar,
  ArrowUpRight,
  Layers,
  Clock,
} from "lucide-react";
import { useAppState } from "../state/useAppState";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../hooks/useProjects";
import { ROLES } from "../constants/roles";

const STAGE_THEMES = {
  Planning: {
    topBar: "from-violet-500 via-purple-500 to-fuchsia-500",
    avatar: "from-violet-500 to-purple-600",
    badge: "bg-purple-50 text-purple-700 border-purple-200/70",
    dot: "bg-purple-500",
    progress: "from-violet-500 via-purple-500 to-fuchsia-500",
  },
  Execution: {
    topBar: "from-blue-500 via-indigo-500 to-violet-500",
    avatar: "from-blue-500 to-indigo-600",
    badge: "bg-blue-50 text-blue-700 border-blue-200/70",
    dot: "bg-blue-500",
    progress: "from-blue-500 to-indigo-600",
  },
  "On Hold": {
    topBar: "from-amber-400 via-orange-500 to-rose-400",
    avatar: "from-amber-500 to-orange-600",
    badge: "bg-amber-50 text-amber-700 border-amber-200/70",
    dot: "bg-amber-500",
    progress: "from-amber-400 to-orange-500",
  },
  Completed: {
    topBar: "from-emerald-400 via-teal-500 to-cyan-500",
    avatar: "from-emerald-500 to-teal-600",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    dot: "bg-emerald-500",
    progress: "from-emerald-500 to-teal-500",
  },
};

function ProjectCard({ project }) {
  const { deleteProject } = useProjects();
  const navigate = useNavigate();

  const { state: { auth } } = useAppState();
  const role = auth.user?.role;
  const isAdmin = role === ROLES.ADMIN;

  const theme = STAGE_THEMES[project.stage] || STAGE_THEMES.Planning;
  const progress = Math.min(100, Math.max(0, project.progress ?? 0));

  const formattedDate = project.createdAt
    ? new Date(project.createdAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

  const dueDateLabel = project.endDate
    ? new Date(project.endDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      })
    : null;

  const subtitle = [
    project.client?.company || project.client?.name,
    project.pointOfContact?.name,
    project.industry,
  ]
    .filter(Boolean)
    .slice(0, 2)
    .join(" • ");

  const initials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((p) => p.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const handleDelete = async (e) => {
    e.stopPropagation();

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProject(project._id);
    } catch (err) {
      alert(err.message || "Unable to delete project.");
    }
  };

  const milestoneCount = project.milestones?.length || 0;

  return (
    <div
      onClick={() => navigate(`/projects/${project._id}`)}
      className="group relative overflow-hidden w-full bg-white border border-gray-200/80 rounded-2xl p-5 pt-6 shadow-xs hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1 hover:border-purple-200 transition-all duration-300 cursor-pointer flex flex-col justify-between"
    >
      {/* Top Stage Gradient Bar */}
      <div
        className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${theme.topBar}`}
      />

      {/* Subtle Hover Glow */}
      <div className="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-purple-500/5 group-hover:bg-purple-500/10 transition-colors pointer-events-none" />

      <div>
        {/* Header */}
        <div className="flex justify-between items-start gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`w-11 h-11 rounded-xl bg-gradient-to-br ${theme.avatar} text-white font-bold text-base flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-300`}
            >
              {project.projectName?.charAt(0).toUpperCase() || "P"}
            </div>

            <div className="min-w-0">
              <h2 className="text-base font-bold text-gray-900 truncate group-hover:text-purple-700 transition-colors">
                {project.projectName}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5 truncate">
                {subtitle || "No client or industry assigned"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {project.projectCode && (
              <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 border border-gray-200/60">
                {project.projectCode}
              </span>
            )}

            {isAdmin && (
              <button
                type="button"
                onClick={handleDelete}
                title="Delete Project"
                className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Stage & Metadata Pills */}
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${theme.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
            {project.stage}
          </span>

          {dueDateLabel && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200/70">
              <Calendar size={12} className="text-gray-400" />
              Due {dueDateLabel}
            </span>
          )}

          {milestoneCount > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50/70 text-indigo-600 border border-indigo-100">
              <Layers size={12} />
              {milestoneCount} {milestoneCount === 1 ? "Milestone" : "Milestones"}
            </span>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-gray-500">Completion</span>
            <span className="font-bold text-gray-800">{progress}%</span>
          </div>

          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${theme.progress} transition-all duration-500`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mt-5 pt-3.5 border-t border-gray-100">
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Clock size={13} />
          <span>{formattedDate || "Recently created"}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center">
            {project.projectManager && (
              <div
                title={`PM: ${project.projectManager.name}`}
                className="w-7 h-7 rounded-full bg-purple-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-purple-700 shadow-2xs"
              >
                {initials(project.projectManager.name)}
              </div>
            )}

            {project.pointOfContact && (
              <div
                title={`POC: ${project.pointOfContact.name}`}
                className={`w-7 h-7 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-700 shadow-2xs ${
                  project.projectManager ? "-ml-2" : ""
                }`}
              >
                {initials(project.pointOfContact.name)}
              </div>
            )}

            {project.teamMembers?.length > 0 && (
              <div
                title={`${project.teamMembers.length} team member(s)`}
                className={`w-7 h-7 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-700 shadow-2xs ${
                  project.projectManager || project.pointOfContact ? "-ml-2" : ""
                }`}
              >
                +{project.teamMembers.length}
              </div>
            )}
          </div>

          <span className="w-7 h-7 rounded-full bg-gray-50 group-hover:bg-purple-600 text-gray-400 group-hover:text-white flex items-center justify-center transition-colors duration-200">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
