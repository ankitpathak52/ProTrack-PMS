import { useEffect, useState, useRef } from "react";
import { useAppState } from "../state/useAppState";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import CreateProjectModal from "../components/modal/CreateProjectModal";
import { Plus, ChevronDown, FolderKanban } from "lucide-react";
import { useProjects } from "../hooks/useProjects";
import { useDashboard } from "../hooks/useDashboard";
import { ROLES } from "../constants/roles";

function Dashboard() {
  const { state: { auth } } = useAppState();
  const role = auth.user?.role;
  const isAdmin = role === ROLES.ADMIN;

  const [selectedTab, setSelectedTab] = useState("All");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [tabDropdownOpen, setTabDropdownOpen] = useState(false);
  const tabDropdownRef = useRef(null);

  const { projects, isLoading, fetchProjects } = useProjects();
  const { summary, fetchSummary } = useDashboard();

  useEffect(() => {
    let stage;
    switch (selectedTab) {
      case "Active":
        stage = "Planning";
        break;
      case "Execution":
        stage = "Execution";
        break;
      case "Completed":
        stage = "Completed";
        break;
      default:
        stage = undefined;
    }
    fetchProjects({ stage });
  }, [selectedTab, isCreateModalOpen, fetchProjects]);

  useEffect(() => {
    fetchSummary();
  }, [isCreateModalOpen, fetchSummary]);

  useEffect(() => {
    const handler = (e) => {
      if (tabDropdownRef.current && !tabDropdownRef.current.contains(e.target)) {
        setTabDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const tabs = [
    { key: "All", label: "All", count: summary?.totalProjects ?? 0 },
    { key: "Active", label: "Active", count: summary?.byStage?.Planning ?? 0 },
    { key: "Execution", label: "Execution", count: summary?.byStage?.Execution ?? 0 },
    { key: "Completed", label: "Completed", count: summary?.byStage?.Completed ?? 0 },
  ];

  const selectedTabData = tabs.find((t) => t.key === selectedTab) || tabs[0];
  const totalCount = summary?.totalProjects ?? projects.length;

  return (
    <div className="flex h-screen bg-[#f6f7fb] overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-4">
          {/* Redesigned Page Header & Filter Tabs */}
          <div className="relative overflow-hidden bg-white border border-gray-200/80 rounded-2xl px-4 py-3 sm:px-6 sm:py-3.5 shadow-xs">
            <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-purple-500/5 pointer-events-none" />

            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 text-white flex items-center justify-center shadow-md shadow-purple-500/20 shrink-0">
                  <FolderKanban size={22} />
                </div>

                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                      {isAdmin ? "Projects" : "My Projects"}
                    </h1>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200/70">
                      {totalCount} {totalCount === 1 ? "Project" : "Projects"}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">
                    {isAdmin
                      ? "Manage, monitor stages, and track team progress across all projects."
                      : "View and track all projects assigned to you."}
                  </p>
                </div>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-purple-500/25 hover:shadow-lg hover:shadow-purple-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer shrink-0"
                >
                  <span className="w-5 h-5 rounded-md bg-white/20 flex items-center justify-center">
                    <Plus size={14} strokeWidth={2.5} />
                  </span>
                  <span>Create Project</span>
                </button>
              )}
            </div>

            {/* Segmented Stage Tabs */}
            <div className="relative mt-3 pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
              {/* Desktop/tablet segmented pills */}
              <div className="hidden sm:inline-flex items-center gap-1.5 bg-gray-100/80 p-1 rounded-xl border border-gray-200/60">
                {tabs.map((tab) => {
                  const active = selectedTab === tab.key;
                  return (
                    <button
                      type="button"
                      key={tab.key}
                      onClick={() => setSelectedTab(tab.key)}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium cursor-pointer whitespace-nowrap transition-all duration-200 ${
                        active
                          ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-sm"
                          : "text-gray-600 hover:text-gray-900 hover:bg-white/70"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.5 rounded-md font-semibold ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-gray-200/80 text-gray-600"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile custom tab dropdown */}
              <div className="sm:hidden relative w-full" ref={tabDropdownRef}>
                <button
                  type="button"
                  onClick={() => setTabDropdownOpen(!tabDropdownOpen)}
                  className="w-full flex items-center justify-between gap-2 border border-gray-200 rounded-xl px-3.5 py-2 bg-gray-50 text-gray-800 text-sm font-medium"
                >
                  <span>
                    {selectedTabData.label} ({selectedTabData.count})
                  </span>
                  <ChevronDown size={15} className="text-gray-400 shrink-0" />
                </button>

                {tabDropdownOpen && (
                  <div className="absolute z-50 mt-1.5 w-full bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                    {tabs.map((tab) => (
                      <div
                        key={tab.key}
                        onClick={() => {
                          setSelectedTab(tab.key);
                          setTabDropdownOpen(false);
                        }}
                        className={`flex items-center justify-between px-3.5 py-2.5 text-sm cursor-pointer hover:bg-purple-50 ${
                          selectedTab === tab.key
                            ? "text-purple-700 font-semibold bg-purple-50/60"
                            : "text-gray-700"
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span className="text-xs text-gray-400">{tab.count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Projects Grid (Cards untouched) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {isLoading &&
              Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-200/70 rounded-2xl p-5 h-52 animate-pulse flex flex-col justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gray-200" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-2/3" />
                      <div className="h-3 bg-gray-100 rounded w-1/2" />
                    </div>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full w-full" />
                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                    <div className="h-3 bg-gray-100 rounded w-24" />
                    <div className="flex gap-1">
                      <div className="w-7 h-7 rounded-full bg-gray-200" />
                      <div className="w-7 h-7 rounded-full bg-gray-200" />
                    </div>
                  </div>
                </div>
              ))}

            {!isLoading && projects.length > 0 ? (
              projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))
            ) : (
              !isLoading && (
                <div className="col-span-1 sm:col-span-2 lg:col-span-3 bg-white border border-dashed border-gray-300 rounded-2xl py-16 px-4 flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
                    <FolderKanban size={26} />
                  </div>
                  <p className="text-gray-800 font-semibold text-base">
                    No Projects Found
                  </p>
                  <p className="text-gray-400 text-sm mt-1 max-w-sm">
                    {selectedTab === "All"
                      ? "Get started by creating your first project."
                      : `There are currently no projects in "${selectedTabData.label}".`}
                  </p>
                  {isAdmin && selectedTab === "All" && (
                    <button
                      type="button"
                      onClick={() => setIsCreateModalOpen(true)}
                      className="mt-4 inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-xl cursor-pointer transition"
                    >
                      <Plus size={16} />
                      Create Project
                    </button>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {isAdmin && isCreateModalOpen && (
        <CreateProjectModal
          openModal={isCreateModalOpen}
          setOpenModal={setIsCreateModalOpen}
        />
      )}
    </div>
  );
}

export default Dashboard;
