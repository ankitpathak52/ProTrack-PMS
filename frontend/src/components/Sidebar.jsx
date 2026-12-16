import { useAppState } from "../state/useAppState";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  FileText,
  CircleHelp,
} from "lucide-react";
import logo from "../assets/logo.svg";
import { ROLES } from "../constants/roles";

function Sidebar({ isOpen = false, onClose = () => {} }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { state: { auth } } = useAppState();
  const role = auth.user?.role;

  const isActive = (path) => {
    if (path === "/dashboard") {
      return (
        location.pathname === "/dashboard" ||
        location.pathname.startsWith("/projects/")
      );
    }
    return location.pathname === path;
  };

  const goTo = (path) => {
    navigate(path);
    onClose();
  };

  const navItems = [
    { path: "/overview", label: "Dashboard", icon: LayoutDashboard },
    { path: "/dashboard", label: "Projects", icon: FolderKanban },
    ...(role === ROLES.ADMIN
      ? [{ path: "/employees", label: "Team", icon: Users }]
      : []),
    { path: "/docs", label: "Docs", icon: FileText, disabled: true },
  ];

  const renderItem = ({ path, label, icon: Icon, disabled = false }) => {
    const active = isActive(path);
    return (
      <button
        type="button"
        key={path}
        disabled={disabled}
        aria-label={disabled ? "Docs (coming soon)" : label}
        title={disabled ? "Coming soon" : label}
        onClick={() => !disabled && goTo(path)}
        className={`group relative w-full flex flex-col items-center py-1 focus:outline-none ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
      >
        {active && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 rounded-r-full bg-gradient-to-b from-violet-600 to-purple-600" />
        )}

        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
            active
              ? "bg-gradient-to-br from-violet-600 to-purple-600 text-white shadow-md shadow-purple-500/25"
              : disabled
              ? "text-gray-400"
              : "text-gray-500 group-hover:bg-purple-50 group-hover:text-purple-600 group-hover:scale-105"
          }`}
        >
          <Icon size={19} strokeWidth={active ? 2.2 : 1.9} />
        </div>

        <span
          className={`text-[11px] mt-1 transition-colors ${
            active
              ? "text-purple-700 font-semibold"
              : "text-gray-500 font-medium group-hover:text-purple-600"
          }`}
        >
          {label}
        </span>
      </button>
    );
  };

  return (
    <>
      {/* Backdrop on mobile when drawer is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-[1px] z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed md:static top-0 left-0 h-screen w-[84px] shrink-0 border-r border-gray-200/80 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-between py-5 z-50 shadow-xs
        transition-transform duration-200
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="w-full flex flex-col items-center">
          {/* Logo */}
          <button
            type="button"
            onClick={() => goTo("/overview")}
            title="ProTrack"
            className="w-11 h-11 rounded-2xl bg-purple-50/80 border border-purple-100 flex items-center justify-center shadow-2xs hover:shadow-sm hover:scale-105 transition cursor-pointer"
          >
            <img src={logo} alt="ProTrack" className="w-6 h-6" />
          </button>

          {/* Main Navigation */}
          <nav className="w-full flex flex-col gap-3 mt-7">
            {navItems.map(renderItem)}
          </nav>
        </div>

        {/* Bottom Help Link */}
        <div className="w-full flex flex-col items-center pt-3">
          <div className="w-10 border-t border-gray-100 mb-3" />
          {renderItem({ path: "/help", label: "Help", icon: CircleHelp })}
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
