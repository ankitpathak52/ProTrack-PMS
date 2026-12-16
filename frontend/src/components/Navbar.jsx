import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/useAppState";
import { Search, Bell, LogOut, Menu } from "lucide-react";
import UpdateProfileModal from "./UpdateProfileModal";
import { useLogin } from "../hooks/useLogin";
import { projectApi } from "../api/projectApi";
import { ROLES } from "../constants/roles";

function Navbar({ onMenuClick = () => {} }) {
  const navigate = useNavigate();
  const { logout } = useLogin();
  const { state: { auth } } = useAppState();
  const role = auth.user?.role;
  const isAdmin = role === ROLES.ADMIN;
  const fetchProjectsList = useCallback(
    (params) => isAdmin ? projectApi.list(params) : projectApi.listMine(params),
    [isAdmin]
  );
  const [showProfileModal, setShowProfileModal] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const searchRef = useRef(null);

  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);
  const [notifications, setNotifications] = useState([]);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  // Debounced project search
  useEffect(() => {
    if (!query.trim()) return;
    const t = setTimeout(async () => {
      try {
        const { data } = await fetchProjectsList({ search: query, limit: 6 });
        setResults(data?.data?.projects || []);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 350);
    return () => clearTimeout(t);
  }, [fetchProjectsList, query]);

  // Notifications: new projects (last 24h) + tasks due within the next 3 days
  useEffect(() => {
    const loadNotifications = async () => {
      try {
        const { data } = await fetchProjectsList({ limit: 50 });
        const projects = data?.data?.projects || [];
        const now = Date.now();
        const soon = now + 3 * 24 * 60 * 60 * 1000;
        const dayAgo = now - 24 * 60 * 60 * 1000;
        const items = [];

        // New projects created in the last 24 hours
        projects.forEach((p) => {
          if (p.createdAt && new Date(p.createdAt).getTime() >= dayAgo) {
            items.push({
              id: `project-${p._id}`,
              title: `New project created: ${p.projectName}`,
              project: p.projectName,
              dueDate: p.createdAt,
              overdue: false,
              link: `/projects/${p._id}`,
              type: "project",
            });
          }
        });

        // Tasks due soon / overdue
        projects.forEach((p) =>
          (p.milestones || []).forEach((m) =>
            (m.sprints || []).forEach((s) =>
              (s.tasks || []).forEach((t) => {
                if (t.dueDate && t.status !== "Done") {
                  const due = new Date(t.dueDate).getTime();
                  if (due >= now - 86400000 && due <= soon) {
                    items.push({
                      id: t._id,
                      title: t.title,
                      project: p.projectName,
                      dueDate: t.dueDate,
                      overdue: due < now,
                      link: `/projects/${p._id}/milestones/${m._id}/sprints/${s._id}/tasks/${t._id}`,
                    });
                  }
                }
              })
            )
          )
        );

        items.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
        setNotifications(items.slice(0, 8));
      } catch {
        setNotifications([]);
      }
    };
    loadNotifications();
  }, [fetchProjectsList]);

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const goToProject = (id) => {
    setSearchOpen(false);
    setQuery("");
    navigate(`/projects/${id}`);
  };

  return (
    <div className="h-12 border-b border-[#E5E7EB] flex justify-between items-center px-4 sm:px-8">
      <div className="flex items-center gap-3 text-sm text-gray-500">
        <button
          onClick={onMenuClick}
          className="md:hidden text-gray-600 hover:text-purple-600 cursor-pointer"
        >
          <Menu size={22} />
        </button>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="relative" ref={searchRef}>
          <Search
            size={20}
            className="cursor-pointer text-gray-500 hover:text-purple-600"
            onClick={() => setSearchOpen((v) => !v)}
          />

          {searchOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  const value = e.target.value;
                  setQuery(value);
                  setResults([]);
                  setSearching(Boolean(value.trim()));
                }}
                placeholder="Search projects..."
                className="w-full px-3 py-2 text-sm border-b border-gray-100 outline-none rounded-t-xl"
              />
              <div className="max-h-64 overflow-y-auto">
                {searching && <p className="px-3 py-3 text-xs text-gray-400">Searching...</p>}
                {!searching && query && results.length === 0 && (
                  <p className="px-3 py-3 text-xs text-gray-400">No projects found.</p>
                )}
                {results.map((p) => (
                  <div
                    key={p._id}
                    onClick={() => goToProject(p._id)}
                    className="px-3 py-2 text-sm hover:bg-purple-50 cursor-pointer"
                  >
                    <p className="text-gray-800">{p.projectName}</p>
                    <p className="text-xs text-gray-400">{p.stage}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={notifRef}>
          <button onClick={() => setNotifOpen((v) => !v)} className="relative cursor-pointer">
            <Bell size={20} className="text-gray-500 hover:text-purple-600" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center">
                {notifications.length}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
              <p className="px-4 py-3 text-sm font-medium text-gray-800 border-b border-gray-100">
                Notifications
              </p>
              <div className="max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="px-4 py-4 text-xs text-gray-400">No new projects or upcoming due tasks. You're all caught up.</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        setNotifOpen(false);
                        navigate(n.link);
                      }}
                      className="px-4 py-3 text-sm hover:bg-purple-50 cursor-pointer border-b border-gray-50 last:border-0"
                    >
                      <p className="text-gray-800">{n.title}</p>
                      <p className="text-xs text-gray-400">{n.project}</p>
                      <p className={`text-xs mt-0.5 ${n.type === "project" ? "text-purple-600" : n.overdue ? "text-red-500" : "text-amber-600"}`}>
                        {n.type === "project" ? "Created" : n.overdue ? "Overdue" : "Due"}{" "}
                        {new Date(n.dueDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <img
          src="https://i.pravatar.cc/150?img=14"
          alt="Profile"
          className="w-8 h-8 rounded-full object-cover cursor-pointer"
          onClick={() => setShowProfileModal(true)}
        />

        <button
          onClick={handleLogout}
          title="Logout"
          className="text-gray-500 hover:text-red-600 cursor-pointer"
        >
          <LogOut size={20} />
        </button>
      </div>

      {showProfileModal && <UpdateProfileModal open setOpen={setShowProfileModal} />}
    </div>
  );
}

export default Navbar;
