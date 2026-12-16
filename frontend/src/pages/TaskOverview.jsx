import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useProjects } from "../hooks/useProjects";

const STATUS_OPTIONS = ["To Do", "In Progress", "Approval Pending", "Done"];

const STATUS_STYLES = {
  "To Do": "bg-gray-100 text-gray-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Approval Pending": "bg-amber-100 text-amber-700",
  Done: "bg-green-100 text-green-700",
};

const PRIORITY_STYLES = {
  Low: "bg-gray-100 text-gray-700",
  Medium: "bg-blue-100 text-blue-700",
  High: "bg-red-100 text-red-600",
};

function initials(name = "") {
  return name.split(" ").map((p) => p.charAt(0)).join("").slice(0, 2).toUpperCase();
}

function formatDate(date) {
  return date
    ? new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    : "—";
}

function findTask(project, milestoneId, sprintId, taskId) {
  const milestone = project?.milestones?.find((m) => m._id === milestoneId);
  const sprint = milestone?.sprints?.find((s) => s._id === sprintId);
  const task = sprint?.tasks?.find((t) => t._id === taskId);
  return { milestone, sprint, task };
}

function TaskOverview() {
  const { id, milestoneId, sprintId, taskId } = useParams();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const { currentProject, isCurrentLoading, fetchProjectById, updateTaskStatus } = useProjects();

  useEffect(() => {
    fetchProjectById(id);
  }, [id, fetchProjectById]);

  const { milestone, sprint, task } = findTask(currentProject, milestoneId, sprintId, taskId);

  const handleStatusChange = async (status) => {
    setStatusOpen(false);
    if (!task || status === task.status) return;

    setSaving(true);
    try {
      await updateTaskStatus(id, milestoneId, sprintId, taskId, status);
    } catch (err) {
      alert(err.message || "Could not update status.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="flex-1 overflow-y-auto p-2 sm:p-3">
          {isCurrentLoading && !currentProject ? (
            <div className="flex justify-center items-center py-24">
              <p className="text-gray-500 text-lg">Loading task...</p>
            </div>
          ) : !currentProject || !task ? (
            <div className="flex justify-center items-center py-24">
              <p className="text-gray-500 text-lg">Task not found.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
                <button
                  onClick={() => navigate("/dashboard")}
                  className="flex items-center gap-1 hover:text-purple-600 cursor-pointer"
                >
                  <ArrowLeft size={16} /> Projects
                </button>
                <span>/</span>
                <button
                  onClick={() => navigate(`/projects/${id}`)}
                  className="hover:text-purple-600 cursor-pointer"
                >
                  {currentProject.projectName}
                </button>
                <span>/</span>
                <span className="text-gray-800">{milestone?.name}</span>
                <span>/</span>
                <span className="text-gray-800">{sprint?.name}</span>
                <span>/</span>
                <span className="text-gray-800">{task.title}</span>
              </div>

              <div className="max-w-[720px] mt-4 bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-400">{task.taskCode}</p>
                    <h1 className="text-2xl font-semibold mt-1">{task.title}</h1>
                    <p className="text-xs text-gray-400 mt-1">
                      {milestone?.name} · {sprint?.name}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Status</span>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setStatusOpen(!statusOpen)}
                        disabled={saving}
                        className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${STATUS_STYLES[task.status]}`}
                      >
                        {task.status}
                        <ChevronDown size={14} />
                      </button>

                      {statusOpen && (
                        <div className="absolute right-0 z-50 mt-1 w-40 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                          {STATUS_OPTIONS.map((s) => (
                            <div
                              key={s}
                              onClick={() => handleStatusChange(s)}
                              className="px-4 py-2 hover:bg-purple-50 cursor-pointer text-sm"
                            >
                              {s}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Priority</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}>
                      {task.priority}
                    </span>
                  </div>

                  {task.tags?.length > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Tags</span>
                      <div className="flex gap-2 flex-wrap justify-end">
                        {task.tags.map((t) => (
                          <span key={t} className="px-3 py-1 rounded-full text-xs bg-purple-50 text-purple-600">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Start date</span>
                    <span className="text-sm text-gray-700">{formatDate(task.startDate)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Due date</span>
                    <span className="text-sm text-gray-700">{formatDate(task.dueDate)}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 mt-6 pt-6">
                  <p className="text-sm text-gray-500 mb-2">Description</p>
                  <p className="text-sm text-gray-700 leading-6">
                    {task.description || "No description provided."}
                  </p>
                </div>

                {task.assignedTo?.length > 0 && (
                  <div className="border-t border-gray-200 mt-6 pt-6">
                    <p className="text-sm text-gray-500 mb-3">Assigned to</p>
                    <div className="flex flex-wrap gap-4">
                      {task.assignedTo.map((member) => (
                        <div key={member._id} className="flex items-center gap-2">
                          <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-[11px] font-semibold text-purple-700">
                            {initials(member.name)}
                          </div>
                          <span className="text-sm text-gray-700">{member.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskOverview;
