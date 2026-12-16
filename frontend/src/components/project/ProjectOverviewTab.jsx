import { useState } from "react";
import { Pencil } from "lucide-react";
import AssignClientModal from "../modal/AssignClientModal";
import ProgressCard from "./ProgressCard";

function initials(name = "") {
  return name.split(" ").map((p) => p.charAt(0)).join("").slice(0, 2).toUpperCase();
}

function formatDate(date) {
  return date
    ? new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    : "To be added";
}

function totalMilestonesAndSprints(project) {
  const milestones = project.milestones || [];
  const completed = milestones.filter((m) => m.status === "Done").length;
  const sprints = milestones.reduce((sum, m) => sum + (m.sprints?.length || 0), 0);
  return { total: milestones.length, completed, sprints };
}

function formatRelativeTime(date) {
  if (!date) return "";
  const diffMs = Date.now() - new Date(date).getTime();
  const diffMin = Math.round(diffMs / 60000);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;

  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;

  const diffDay = Math.round(diffHr / 24);
  if (diffDay === 1) return "1 day ago";
  if (diffDay < 7) return `${diffDay} days ago`;

  return new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

function buildRecentActivities(project) {
  const activities = [];

  if (project.createdAt) {
    activities.push({
      id: `project-${project._id}`,
      text: `Project "${project.projectName}" created`,
      date: project.createdAt,
    });
  }

  if (project.client && project.updatedAt) {
    activities.push({
      id: `client-${project._id}`,
      text: `Client "${project.client.name}" assigned to project`,
      date: project.updatedAt,
    });
  }

  (project.milestones || []).forEach((m) => {
    if (m.createdAt) {
      activities.push({
        id: `milestone-${m._id}`,
        text: `Milestone "${m.name}" created`,
        date: m.createdAt,
      });
    }

    (m.sprints || []).forEach((s) => {
      if (s.createdAt) {
        activities.push({
          id: `sprint-${s._id}`,
          text: `Sprint "${s.name}" created under ${m.name}`,
          date: s.createdAt,
        });
      }

      (s.tasks || []).forEach((t) => {
        if (t.createdAt) {
          activities.push({
            id: `task-${t._id}`,
            text: `Task "${t.title}" created`,
            date: t.createdAt,
          });
        }
      });
    });
  });

  return activities
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);
}

function ClientAvatar({ name }) {
  return (
    <span className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center text-[10px] font-semibold text-purple-700">
      {initials(name)}
    </span>
  );
}

function ProjectOverviewTab({ project, isAdmin = false, canUpdateProgress = isAdmin, onUpdated = () => {} }) {
  const [assignClientOpen, setAssignClientOpen] = useState(false);
  const { total, completed } = totalMilestonesAndSprints(project);
  const recentActivities = buildRecentActivities(project);

  return (
    <div>
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <ProgressCard project={project} canEdit={canUpdateProgress} onUpdated={onUpdated} />

        <div className="border border-[#E5E7EB] rounded-xl p-4">
          <p className="text-xs text-gray-500">Milestones</p>
          <p className="text-2xl font-semibold mt-1">{total}</p>
          <p className="text-xs text-gray-400 mt-1">{completed} completed</p>
        </div>

        <div className="border border-[#E5E7EB] rounded-xl p-4">
          <p className="text-xs text-gray-500">Team</p>
          <p className="text-2xl font-semibold mt-1">{project.teamMembers?.length ?? 0}</p>
          <p className="text-xs text-gray-400 mt-1">Employees</p>
        </div>

        <div className="border border-[#E5E7EB] rounded-xl p-4">
          <p className="text-xs text-gray-500">Stage</p>
          <p className="text-lg font-semibold mt-1">{project.stage}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Brief */}
        <div className="lg:col-span-2 border border-[#E5E7EB] rounded-xl p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Brief</h3>
          </div>

          <div className="mt-4 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Industry</span>
              <span className="text-gray-800">{project.industry || "—"}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Service</span>
              <span className="text-gray-800">{project.service || "—"}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Type</span>
              <span className="text-gray-800">{project.projectType || "—"}</span>
            </div>
            <div className="flex justify-between text-sm gap-6">
              <span className="text-gray-500 shrink-0">Description</span>
              <span className="text-gray-800 text-right">{project.description || "To be added"}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Start</span>
              <span className="text-gray-800">{formatDate(project.startDate)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Target Delivery</span>
              <span className="text-gray-800">{formatDate(project.endDate)}</span>
            </div>
          </div>

          <h3 className="font-semibold mt-6">Team</h3>

          <div className="mt-4 space-y-4">
            <div className="flex justify-between text-sm items-center">
              <span className="text-gray-500">POC</span>
              <span className="text-gray-800">{project.pointOfContact?.name || "To be assigned"}</span>
            </div>
            <div className="flex justify-between text-sm items-center">
              <span className="text-gray-500">Project Manager</span>
              <span className="text-gray-800">{project.projectManager?.name || "To be assigned"}</span>
            </div>

            <div className="flex justify-between text-sm items-center">
              <span className="text-gray-500">Client</span>

              {project.client ? (
                isAdmin ? (
                  <button
                    onClick={() => setAssignClientOpen(true)}
                    className="flex items-center gap-2 text-gray-800 hover:text-purple-600 cursor-pointer"
                  >
                    <ClientAvatar name={project.client.name} />
                    {project.client.name}
                    <Pencil size={12} className="text-gray-400" />
                  </button>
                ) : (
                  <span className="flex items-center gap-2 text-gray-800">
                    <ClientAvatar name={project.client.name} />
                    {project.client.name}
                  </span>
                )
              ) : isAdmin ? (
                <button
                  onClick={() => setAssignClientOpen(true)}
                  className="flex items-center gap-2 text-purple-600 hover:text-purple-700 text-sm font-medium cursor-pointer"
                >
                  <Pencil size={14} /> Assign client
                </button>
              ) : (
                <span className="text-gray-400">Not assigned</span>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activities + Milestones */}
        <div className="space-y-6">
          <div className="border border-[#E5E7EB] rounded-xl p-5">
            <h3 className="font-semibold mb-3">Recent Activities</h3>

            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start justify-between gap-3 py-3 border-b border-gray-100 last:border-0"
                >
                  <span className="text-sm text-gray-700">{activity.text}</span>
                  <span className="text-xs text-gray-400 shrink-0">
                    {formatRelativeTime(activity.date)}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400">No activity yet.</p>
            )}
          </div>

          <div className="border border-[#E5E7EB] rounded-xl p-5">
            <h3 className="font-semibold mb-3">Milestones</h3>

            {(project.milestones || []).length > 0 ? (
              project.milestones.map((m, index) => (
                <div key={m._id} className="py-3 border-b border-gray-100 last:border-0">
                  <p className="text-sm text-gray-800">{m.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Milestone {index + 1}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400">No milestones yet.</p>
            )}
          </div>
        </div>
      </div>

      {isAdmin && assignClientOpen && (
        <AssignClientModal
          open={assignClientOpen}
          setOpen={setAssignClientOpen}
          projectId={project._id}
          currentClient={project.client}
        />
      )}
    </div>
  );
}

export default ProjectOverviewTab;
