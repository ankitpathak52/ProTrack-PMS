import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/useAppState";
import {
  FolderKanban,
  ClipboardList,
  Rocket,
  CheckCircle2,
  CalendarClock,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  Users,
  Sparkles,
  Layers,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useDashboard } from "../hooks/useDashboard";
import { useProjects } from "../hooks/useProjects";
import { useEmployees } from "../hooks/useEmployees";
import { ROLES } from "../constants/roles";

const STAGES = [
  {
    key: "Planning",
    color: "#8b5cf6",
    dot: "bg-violet-500",
    bar: "from-violet-500 to-purple-500",
    badge: "bg-purple-50 text-purple-700 border-purple-200/70",
  },
  {
    key: "Execution",
    color: "#3b82f6",
    dot: "bg-blue-500",
    bar: "from-blue-500 to-indigo-500",
    badge: "bg-blue-50 text-blue-700 border-blue-200/70",
  },
  {
    key: "Completed",
    color: "#10b981",
    dot: "bg-emerald-500",
    bar: "from-emerald-500 to-teal-500",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  },
];

const AVATAR_GRADIENTS = [
  "from-violet-500 to-purple-600",
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-orange-400 to-pink-500",
];

function KpiCard({ title, value, sub, icon: Icon, strip, iconBg, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group relative overflow-hidden bg-white border border-gray-200/80 rounded-2xl p-4 pt-5 shadow-xs hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-0.5 hover:border-purple-200 transition-all duration-200 cursor-pointer"
    >
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${strip}`} />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-gray-500">{title}</p>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
            {value}
          </p>
          <p className="text-xs text-gray-400 mt-1">{sub}</p>
        </div>
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${iconBg}`}
        >
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function Overview() {
  const navigate = useNavigate();
  const { state: { auth } } = useAppState();
  const user = auth.user;
  const isAdmin = user?.role === ROLES.ADMIN;

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [now] = useState(() => Date.now());
  const { summary, isLoading, fetchSummary } = useDashboard();
  const { projects, fetchProjects } = useProjects();
  const { employees, fetchEmployees } = useEmployees();

  useEffect(() => {
    fetchSummary();
    fetchProjects({ limit: 100 });
    if (isAdmin) {
      fetchEmployees({ limit: 10 });
    }
  }, [isAdmin, fetchSummary, fetchProjects, fetchEmployees]);

  const total = summary?.totalProjects ?? 0;
  const by = useMemo(() => summary?.byStage || {}, [summary]);
  const stageTotal = STAGES.reduce((s, st) => s + (by[st.key] || 0), 0);

  const donut = useMemo(() => {
    if (!stageTotal) return "conic-gradient(#e5e7eb 0% 100%)";
    let acc = 0;
    const parts = STAGES.map((st) => {
      const pct = ((by[st.key] || 0) / stageTotal) * 100;
      const p = `${st.color} ${acc}% ${acc + pct}%`;
      acc += pct;
      return p;
    });
    return `conic-gradient(${parts.join(", ")})`;
  }, [by, stageTotal]);

  const avgProgress = useMemo(() => {
    if (!projects.length) return 0;
    return Math.round(
      projects.reduce((s, p) => s + (p.progress || 0), 0) / projects.length
    );
  }, [projects]);

  const deadlines = useMemo(() => {
    return projects
      .filter((p) => p.endDate && p.stage !== "Completed")
      .sort((a, b) => new Date(a.endDate) - new Date(b.endDate))
      .slice(0, 4)
      .map((p) => ({
        id: p._id,
        name: p.projectName,
        date: new Date(p.endDate),
        days: Math.ceil((new Date(p.endDate).getTime() - now) / 86400000),
      }));
  }, [projects, now]);

  const recent = useMemo(() => {
    return [...projects]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [projects]);

  const hour = new Date(now).getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const firstName = (user?.name || "There").split(" ")[0];

  const badgeFor = (stage) =>
    STAGES.find((s) => s.key === stage)?.badge ||
    "bg-gray-100 text-gray-600 border-gray-200";

  const initials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((p) => p.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="flex h-screen bg-[#f6f7fb] overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-4">
          {/* Hero Welcome Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-5 py-5 sm:px-7 sm:py-6 text-white shadow-md shadow-purple-500/20">
            <div className="absolute -right-12 -top-12 w-52 h-52 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute right-28 -bottom-16 w-40 h-40 rounded-full bg-white/10 pointer-events-none" />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 border border-white/20 px-3 py-1 rounded-full">
                  <Sparkles size={12} className="text-amber-300" />
                  {greeting} 👋
                </span>

                <h1 className="text-2xl sm:text-3xl font-bold mt-2.5 tracking-tight">
                  Welcome back,{" "}
                  <span className="text-purple-200">{firstName}!</span>
                </h1>

                <p className="text-indigo-100/90 mt-1 text-xs sm:text-sm max-w-xl">
                  {isAdmin
                    ? "Here is a live snapshot of all projects, team velocity, and upcoming deadlines."
                    : "Here is a live snapshot of your assigned projects and upcoming deadlines."}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 mt-4">
                  <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                    className="inline-flex items-center gap-2 bg-white text-purple-700 hover:bg-purple-50 text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl shadow-sm cursor-pointer transition"
                  >
                    View Projects <ArrowRight size={15} />
                  </button>

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => navigate("/employees")}
                      className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl cursor-pointer transition"
                    >
                      <Users size={15} /> Manage Team
                    </button>
                  )}
                </div>
              </div>

              {/* Compact Live Metrics inside Banner */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
                <div className="bg-white/15 backdrop-blur-xs border border-white/15 rounded-xl px-3.5 py-2.5 text-center min-w-[88px]">
                  <p className="text-[11px] text-indigo-100">Projects</p>
                  <p className="text-xl sm:text-2xl font-bold mt-0.5">{total}</p>
                </div>
                <div className="bg-white/15 backdrop-blur-xs border border-white/15 rounded-xl px-3.5 py-2.5 text-center min-w-[88px]">
                  <p className="text-[11px] text-indigo-100">Active</p>
                  <p className="text-xl sm:text-2xl font-bold mt-0.5">
                    {(by.Planning ?? 0) + (by.Execution ?? 0)}
                  </p>
                </div>
                <div className="bg-white/15 backdrop-blur-xs border border-white/15 rounded-xl px-3.5 py-2.5 text-center min-w-[88px]">
                  <p className="text-[11px] text-indigo-100">Avg Progress</p>
                  <p className="text-xl sm:text-2xl font-bold mt-0.5">
                    {avgProgress}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {isLoading && !summary ? (
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-200/80 rounded-2xl p-5 h-28 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <>
              {/* 4 KPI Cards */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                <KpiCard
                  title="Total Projects"
                  value={total}
                  sub={
                    isAdmin
                      ? `${summary?.totalEmployees ?? 0} employees onboard`
                      : "Assigned to you"
                  }
                  icon={FolderKanban}
                  strip="from-violet-500 to-purple-600"
                  iconBg="bg-purple-50 text-purple-600"
                  onClick={() => navigate("/dashboard")}
                />
                <KpiCard
                  title="In Planning"
                  value={by.Planning ?? 0}
                  sub="Getting ready to start"
                  icon={ClipboardList}
                  strip="from-fuchsia-500 to-purple-500"
                  iconBg="bg-fuchsia-50 text-fuchsia-600"
                  onClick={() => navigate("/dashboard")}
                />
                <KpiCard
                  title="In Execution"
                  value={by.Execution ?? 0}
                  sub="Work in progress"
                  icon={Rocket}
                  strip="from-blue-500 to-indigo-600"
                  iconBg="bg-blue-50 text-blue-600"
                  onClick={() => navigate("/dashboard")}
                />
                <KpiCard
                  title="Completed"
                  value={by.Completed ?? 0}
                  sub="Successfully delivered"
                  icon={CheckCircle2}
                  strip="from-emerald-500 to-teal-500"
                  iconBg="bg-emerald-50 text-emerald-600"
                  onClick={() => navigate("/dashboard")}
                />
              </div>

              {/* Middle Row: Stage Donut + Overall Health + Upcoming Deadlines */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Project Status Breakdown */}
                <div className="lg:col-span-5 bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                        <Layers size={17} />
                      </span>
                      <h3 className="font-semibold text-gray-900">
                        Project Stages
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-gray-400">
                      {stageTotal} total
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-6 mt-5">
                    <div
                      className="relative w-32 h-32 shrink-0 rounded-full shadow-inner"
                      style={{ background: donut }}
                    >
                      <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center shadow-2xs">
                        <span className="text-2xl font-bold text-gray-900 leading-none">
                          {stageTotal}
                        </span>
                        <span className="text-[11px] text-gray-400 mt-1">
                          Projects
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 flex-1 w-full">
                      {STAGES.map((st) => {
                        const count = by[st.key] || 0;
                        const pct = stageTotal
                          ? Math.round((count / stageTotal) * 100)
                          : 0;
                        return (
                          <div key={st.key}>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="flex items-center gap-2 text-gray-600 font-medium">
                                <span
                                  className={`w-2 h-2 rounded-full ${st.dot}`}
                                />
                                {st.key}
                              </span>
                              <span className="font-semibold text-gray-800">
                                {count}{" "}
                                <span className="text-gray-400 font-normal">
                                  ({pct}%)
                                </span>
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                              <div
                                className={`h-full rounded-full bg-gradient-to-r ${st.bar}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Overall Progress */}
                <div className="lg:col-span-3 bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">
                        Overall Progress
                      </h3>
                      <span className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                        <TrendingUp size={17} />
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-2">
                      <p className="text-4xl font-bold text-gray-900">
                        {avgProgress}%
                      </p>
                      <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                        Avg
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Average completion across projects
                    </p>

                    <div className="w-full h-2.5 bg-gray-100 rounded-full mt-4 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 transition-all duration-500"
                        style={{ width: `${avgProgress}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mt-5">
                    <div className="rounded-xl bg-purple-50/70 border border-purple-100 p-3">
                      <p className="text-[11px] font-medium text-purple-600">
                        Active
                      </p>
                      <p className="text-xl font-bold text-purple-800 mt-0.5">
                        {(by.Planning ?? 0) + (by.Execution ?? 0)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-3 flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-medium text-blue-600">
                          In Execution
                        </p>
                        <p className="text-xl font-bold text-blue-700 mt-0.5">
                          {by.Execution ?? 0}
                        </p>
                      </div>
                      <Rocket size={18} className="text-blue-400" />
                    </div>
                  </div>
                </div>

                {/* Upcoming Deadlines */}
                <div className="lg:col-span-4 bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs flex flex-col">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center">
                        <CalendarClock size={17} />
                      </span>
                      <h3 className="font-semibold text-gray-900">
                        Upcoming Deadlines
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate("/dashboard")}
                      className="text-xs font-semibold text-purple-600 hover:text-purple-700 cursor-pointer"
                    >
                      View all
                    </button>
                  </div>

                  <div className="mt-4 space-y-2.5 flex-1">
                    {deadlines.length > 0 ? (
                      deadlines.map((d) => (
                        <div
                          key={d.id}
                          onClick={() => navigate(`/projects/${d.id}`)}
                          className="flex items-center justify-between gap-3 cursor-pointer hover:bg-purple-50/50 rounded-xl p-2 -mx-2 transition"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-gray-800 truncate">
                              {d.name}
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">
                              {d.date.toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                          <span
                            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                              d.days < 0
                                ? "bg-rose-50 text-rose-600 border border-rose-200/70"
                                : d.days <= 7
                                ? "bg-amber-50 text-amber-600 border border-amber-200/70"
                                : "bg-emerald-50 text-emerald-600 border border-emerald-200/70"
                            }`}
                          >
                            {d.days < 0
                              ? `${Math.abs(d.days)}d overdue`
                              : d.days === 0
                              ? "Today"
                              : `${d.days}d left`}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400 py-10 text-center">
                        No upcoming deadlines
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Row: Recent Projects + Team / Quick Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Recent Projects */}
                <div className="lg:col-span-7 bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">
                      Recent Projects
                    </h3>
                    <button
                      type="button"
                      onClick={() => navigate("/dashboard")}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-purple-700 cursor-pointer"
                    >
                      View all <ArrowRight size={13} />
                    </button>
                  </div>

                  <div className="mt-3 divide-y divide-gray-100">
                    {recent.length > 0 ? (
                      recent.map((p) => (
                        <div
                          key={p._id}
                          onClick={() => navigate(`/projects/${p._id}`)}
                          className="group flex items-center gap-3.5 py-3 cursor-pointer hover:bg-purple-50/40 rounded-xl px-2 -mx-2 transition"
                        >
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-2xs shrink-0">
                            {p.projectName?.charAt(0).toUpperCase()}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-semibold text-gray-800 truncate group-hover:text-purple-700 transition">
                                {p.projectName}
                              </p>
                              {p.projectCode && (
                                <span className="hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">
                                  {p.projectCode}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2.5 mt-1.5">
                              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500"
                                  style={{ width: `${p.progress || 0}%` }}
                                />
                              </div>
                              <span className="text-xs font-semibold text-gray-600 w-9 text-right">
                                {p.progress || 0}%
                              </span>
                            </div>
                          </div>

                          <span
                            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border shrink-0 ${badgeFor(
                              p.stage
                            )}`}
                          >
                            {p.stage}
                          </span>

                          <ArrowUpRight
                            size={15}
                            className="text-gray-300 group-hover:text-purple-600 shrink-0 transition"
                          />
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400 py-10 text-center">
                        No projects yet
                      </p>
                    )}
                  </div>
                </div>

                {/* Team Snapshot (Admin) or Quick Workspace Shortcuts */}
                <div className="lg:col-span-5 bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                          <Users size={17} />
                        </span>
                        <h3 className="font-semibold text-gray-900">
                          {isAdmin ? "Team Snapshot" : "Quick Navigation"}
                        </h3>
                      </div>

                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => navigate("/employees")}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-purple-700 cursor-pointer"
                        >
                          View team <ArrowRight size={13} />
                        </button>
                      )}
                    </div>

                    {isAdmin && employees.length > 0 ? (
                      <div className="mt-4 space-y-2.5">
                        {employees.slice(0, 4).map((emp, idx) => (
                          <div
                            key={emp.id}
                            onClick={() => navigate("/employees")}
                            className="flex items-center justify-between gap-3 p-2 -mx-2 rounded-xl hover:bg-purple-50/40 cursor-pointer transition"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${
                                  AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length]
                                } text-white text-xs font-bold flex items-center justify-center shrink-0`}
                              >
                                {initials(emp.name)}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-gray-800 truncate">
                                  {emp.name}
                                </p>
                                <p className="text-xs text-gray-400 truncate">
                                  {emp.designation || emp.department || "Employee"}
                                </p>
                              </div>
                            </div>

                            <span
                              className={`text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0 ${
                                emp.isActive
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-gray-100 text-gray-500"
                              }`}
                            >
                              {emp.isActive ? "Active" : "Inactive"}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-4 grid grid-cols-1 gap-3">
                        <button
                          type="button"
                          onClick={() => navigate("/dashboard")}
                          className="text-left p-3.5 rounded-xl bg-purple-50/70 border border-purple-100 hover:bg-purple-100/70 transition cursor-pointer"
                        >
                          <FolderKanban size={18} className="text-purple-600" />
                          <p className="text-sm font-semibold text-gray-800 mt-2">
                            All Projects
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Open boards & sprints
                          </p>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                    <span>Need help managing projects?</span>
                    <button
                      type="button"
                      onClick={() => navigate("/help")}
                      className="font-semibold text-purple-600 hover:text-purple-700 cursor-pointer"
                    >
                      Open Help →
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Overview;
