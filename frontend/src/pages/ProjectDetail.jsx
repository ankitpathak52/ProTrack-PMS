import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppState } from "../state/useAppState";
import { ArrowLeft, Pencil } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useProjects } from "../hooks/useProjects";
import { ROLES } from "../constants/roles";
import ProjectOverviewTab from "../components/project/ProjectOverviewTab";
import ProjectTeamTab from "../components/project/ProjectTeamTab";
import ProjectPlanningTab from "../components/project/ProjectPlanningTab";
import EditProjectModal from "../components/modal/EditProjectModal";

const TABS = [
  { key: "overview", label: "Overview" },
  { key: "team", label: "Team" },
  { key: "planning", label: "Planning" },
];

const STAGE_STYLES = {
  Planning: "bg-purple-100 text-purple-700",
  Execution: "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
  "On Hold": "bg-red-100 text-red-600",
};

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [editOpen, setEditOpen] = useState(false);

  const { state: { auth } } = useAppState();
  const { currentProject, isCurrentLoading, fetchProjectById } = useProjects();
  const role = auth.user?.role;
  const isAdmin = role === ROLES.ADMIN;
  const currentUserId = auth.user?.id ?? auth.user?._id;
  const isAssignedEmployee = role === ROLES.EMPLOYEE && [
    ...(currentProject?.teamMembers || []),
    currentProject?.projectManager,
  ].some((member) => {
    const memberId = member?._id ?? member?.id ?? member;
    return memberId && String(memberId) === String(currentUserId);
  });

  useEffect(() => {
    fetchProjectById(id);
  }, [id, fetchProjectById]);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="flex-1 overflow-y-auto p-2 sm:p-3">
          {isCurrentLoading && !currentProject ? (
            <div className="flex justify-center items-center py-24">
              <p className="text-gray-500 text-lg">Loading project...</p>
            </div>
          ) : !currentProject ? (
            <div className="flex justify-center items-center py-24">
              <p className="text-gray-500 text-lg">Project not found.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <button
                  onClick={() => navigate("/dashboard")}
                  className="flex items-center gap-1 hover:text-purple-600 cursor-pointer"
                >
                  <ArrowLeft size={16} /> Projects
                </button>
                <span>/</span>
                <span className="text-gray-800">{currentProject.projectName}</span>
              </div>

              <div className="flex items-center justify-between gap-3 mt-3">
                <div className="flex items-center gap-3 min-w-0">
                  <h1 className="text-2xl sm:text-3xl font-bold truncate">
                    {currentProject.projectName}
                  </h1>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 ${
                      STAGE_STYLES[currentProject.stage] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {currentProject.stage}
                  </span>
                </div>

                {isAdmin && (
                  <button
                    onClick={() => setEditOpen(true)}
                    className="flex items-center gap-2 border border-[#E5E7EB] bg-white hover:bg-purple-50 hover:text-purple-600 px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer shrink-0"
                  >
                    <Pencil size={15} /> Edit
                  </button>
                )}
              </div>

              <p className="text-gray-500 text-sm mt-1">
                {currentProject.projectCode}
                {currentProject.createdAt
                  ? ` · created ${new Date(currentProject.createdAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                    })}`
                  : ""}
              </p>

              <div className="flex gap-6 mt-4 border-b border-[#E5E7EB]">
                {TABS.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`pb-3 cursor-pointer whitespace-nowrap transition ${
                      activeTab === tab.key
                        ? "text-purple-600 font-semibold border-b-2 border-purple-600"
                        : "text-gray-500 hover:text-black"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                {activeTab === "overview" && (
                  <ProjectOverviewTab
                    project={currentProject}
                    isAdmin={isAdmin}
                    canUpdateProgress={isAdmin || isAssignedEmployee}
                    onUpdated={() => fetchProjectById(id)}
                  />
                )}
                {activeTab === "team" && (
                  <ProjectTeamTab project={currentProject} isAdmin={isAdmin} />
                )}
                {activeTab === "planning" && (
                  <ProjectPlanningTab project={currentProject} isAdmin={isAdmin} />
                )}
              </div>

              {isAdmin && editOpen && (
                <EditProjectModal
                  open={editOpen}
                  setOpen={setEditOpen}
                  project={currentProject}
                  onUpdated={() => fetchProjectById(id)}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail;
