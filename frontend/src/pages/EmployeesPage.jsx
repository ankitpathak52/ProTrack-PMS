import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Trash2,
  Search,
  Mail,
  Briefcase,
  Building2,
  Phone,
  Users,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import CreateEmployeeModal from "../components/modal/CreateEmployeeModal";

import { useEmployees } from "../hooks/useEmployees";

const GRADIENTS = [
  "from-violet-500 to-purple-600",
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-orange-400 to-pink-500",
  "from-rose-500 to-pink-600",
  "from-cyan-500 to-blue-600",
];

const gradientFor = (name = "") =>
  GRADIENTS[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % GRADIENTS.length];

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((p) => p.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

function EmployeesPage() {
  const { employees, isLoading, fetchEmployees, deleteEmployee } = useEmployees();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openCreate, setOpenCreate] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchEmployees({ search });
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, fetchEmployees]);

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this employee? This cannot be undone.")) {
      return;
    }

    try {
      await deleteEmployee(id);
    } catch (err) {
      alert(err.message || "Could not delete employee.");
    }
  };

  const activeCount = useMemo(
    () => employees.filter((e) => e.isActive).length,
    [employees]
  );
  const inactiveCount = employees.length - activeCount;

  const filteredEmployees = useMemo(() => {
    if (statusFilter === "Active") return employees.filter((e) => e.isActive);
    if (statusFilter === "Inactive") return employees.filter((e) => !e.isActive);
    return employees;
  }, [employees, statusFilter]);

  const filterTabs = [
    { key: "All", label: "All", count: employees.length },
    { key: "Active", label: "Active", count: activeCount },
    { key: "Inactive", label: "Inactive", count: inactiveCount },
  ];

  return (
    <div className="flex h-screen bg-[#f6f7fb] overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-4">
          {/* Header Card */}
          <div className="relative overflow-hidden bg-white border border-gray-200/80 rounded-2xl px-4 py-3 sm:px-6 sm:py-3.5 shadow-xs">
            <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-purple-500/5 pointer-events-none" />

            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 text-white flex items-center justify-center shadow-md shadow-purple-500/20 shrink-0">
                  <Users size={22} />
                </div>

                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                      Employees
                    </h1>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200/70">
                      {employees.length}{" "}
                      {employees.length === 1 ? "Member" : "Members"}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">
                    Manage your team members, designations, and departments.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpenCreate(true)}
                className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-purple-500/25 hover:shadow-lg hover:shadow-purple-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer shrink-0"
              >
                <span className="w-5 h-5 rounded-md bg-white/20 flex items-center justify-center">
                  <Plus size={14} strokeWidth={2.5} />
                </span>
                <span>Add Employee</span>
              </button>
            </div>

            {/* Search + Status Filter Pills */}
            <div className="relative mt-3 pt-3 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 bg-gray-100/80 p-1 rounded-xl border border-gray-200/60 self-start">
                {filterTabs.map((tab) => {
                  const active = statusFilter === tab.key;
                  return (
                    <button
                      type="button"
                      key={tab.key}
                      onClick={() => setStatusFilter(tab.key)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap transition-all duration-200 ${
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

              <div className="relative w-full md:w-80">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search by name, email, department..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-gray-50/80 border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition"
                />
              </div>
            </div>
          </div>

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-200/70 rounded-2xl p-5 h-56 animate-pulse flex flex-col justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gray-200" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-1/2" />
                      <div className="h-3 bg-gray-100 rounded w-1/3" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-100 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-2/3" />
                  </div>
                  <div className="h-6 bg-gray-100 rounded-full w-24" />
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && filteredEmployees.length === 0 && (
            <div className="bg-white border border-dashed border-gray-300 rounded-2xl py-16 px-4 flex flex-col items-center justify-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
                <Users size={26} />
              </div>
              <p className="text-gray-800 font-semibold text-base">
                No Employees Found
              </p>
              <p className="text-gray-400 text-sm mt-1 max-w-sm">
                {search
                  ? `No team members matched "${search}".`
                  : "Get started by adding your first team member."}
              </p>
              {!search && (
                <button
                  type="button"
                  onClick={() => setOpenCreate(true)}
                  className="mt-4 inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-xl cursor-pointer transition"
                >
                  <Plus size={16} />
                  Add Employee
                </button>
              )}
            </div>
          )}

          {/* Employee Cards */}
          {!isLoading && filteredEmployees.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredEmployees.map((employee) => {
                const grad = gradientFor(employee.name);
                return (
                  <div
                    key={employee.id}
                    className="group relative overflow-hidden bg-white border border-gray-200/80 rounded-2xl p-5 pt-6 shadow-xs hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1 hover:border-purple-200 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Top Gradient Accent Bar */}
                    <div
                      className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${grad}`}
                    />

                    {/* Subtle Hover Glow */}
                    <div className="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-purple-500/5 group-hover:bg-purple-500/10 transition-colors pointer-events-none" />

                    <div>
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${grad} text-white text-base font-bold flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-300`}
                          >
                            {initials(employee.name)}
                          </div>

                          <div className="min-w-0">
                            <h2 className="text-base font-bold text-gray-900 truncate">
                              {employee.name}
                            </h2>
                            <p className="text-xs text-gray-500 truncate flex items-center gap-1 mt-0.5">
                              <Briefcase size={12} className="text-gray-400 shrink-0" />
                              <span className="truncate">
                                {employee.designation || "Team Member"}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                              employee.isActive
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                                : "bg-gray-100 text-gray-600 border-gray-200"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                employee.isActive ? "bg-emerald-500" : "bg-gray-400"
                              }`}
                            />
                            {employee.isActive ? "Active" : "Inactive"}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleDelete(employee.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                            title="Delete Employee"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="mt-4 space-y-2.5">
                        <div className="flex items-center gap-2.5 text-sm text-gray-600">
                          <span className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                            <Mail size={14} />
                          </span>
                          <span className="text-xs sm:text-sm truncate">
                            {employee.email}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5 text-sm text-gray-600">
                          <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                            <Building2 size={14} />
                          </span>
                          <span className="text-xs sm:text-sm truncate">
                            {employee.department || "No department assigned"}
                          </span>
                        </div>

                        {employee.phone && (
                          <div className="flex items-center gap-2.5 text-sm text-gray-600">
                            <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                              <Phone size={14} />
                            </span>
                            <span className="text-xs sm:text-sm truncate">
                              {employee.phone}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-4 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-100">
                        {employee.department || "General"}
                      </span>

                      <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                        {employee.role || "EMPLOYEE"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <CreateEmployeeModal open={openCreate} setOpen={setOpenCreate} />
    </div>
  );
}

export default EmployeesPage;
