import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, ChevronDown, ChevronUp, Tag } from "lucide-react";
import CreateMilestoneModal from "../modal/CreateMilestoneModal";
import CreateSprintModal from "../modal/CreateSprintModal";
import CreateTaskModal from "../modal/CreateTaskModal";

const PRIORITY_DOT = {
  Low: "bg-gray-400",
  Medium: "bg-blue-500",
  High: "bg-red-500",
};

function TaskCard({ task, onClick }) {
  return (
    <div
      onClick={onClick}
      className="border border-gray-200 rounded-xl p-3 mt-2 hover:shadow-sm cursor-pointer bg-white"
    >
      <div className="flex justify-between items-start">
        <p className="text-sm font-medium text-gray-800">{task.title}</p>
        <span className="text-[10px] text-gray-400">{task.taskCode}</span>
      </div>

      {task.description && (
        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{task.description}</p>
      )}

      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-2">
          {task.dueDate && (
            <span className="text-[11px] text-gray-500">
              Due: {new Date(task.dueDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
            </span>
          )}
          <span className={`w-2 h-2 rounded-full ${PRIORITY_DOT[task.priority] || "bg-gray-400"}`} />
          {task.tags?.length > 0 && <Tag size={12} className="text-gray-400" />}
        </div>

        {task.assignedTo?.length > 0 && (
          <div className="flex -space-x-2">
            {task.assignedTo.slice(0, 3).map((m) => (
              <div
                key={m._id}
                title={m.name}
                className="w-6 h-6 rounded-full bg-purple-100 border-2 border-white flex items-center justify-center text-[9px] font-semibold text-purple-700"
              >
                {m.name?.charAt(0)}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SprintGroup({ sprint, onTaskClick }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="mt-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-sm font-medium text-gray-700 cursor-pointer"
      >
        <span>{sprint.name}</span>
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {open && (
        <div>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-pink-50 text-pink-600 font-medium">
              Tasks {sprint.tasks?.length || 0}
            </span>
          </div>

          {sprint.tasks?.map((task) => (
            <TaskCard key={task._id} task={task} onClick={() => onTaskClick(sprint, task)} />
          ))}
        </div>
      )}
    </div>
  );
}

function MilestoneColumn({ milestone, onTaskClick }) {
  return (
    <div className="w-72 shrink-0 bg-gray-50 rounded-xl p-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-800">{milestone.name}</h3>
      </div>

      {milestone.sprints?.length > 0 ? (
        milestone.sprints.map((sprint) => (
          <SprintGroup key={sprint._id} sprint={sprint} onTaskClick={onTaskClick} />
        ))
      ) : (
        <p className="text-xs text-gray-400 mt-3">No sprints yet.</p>
      )}
    </div>
  );
}

function ProjectPlanningTab({ project, isAdmin = false }) {
  const navigate = useNavigate();
  const [createOpen, setCreateOpen] = useState(false);
  const [milestoneModalOpen, setMilestoneModalOpen] = useState(false);
  const [sprintModalOpen, setSprintModalOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setCreateOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const milestones = project.milestones || [];

  const handleTaskClick = (milestone, sprint, task) => {
    navigate(
      `/projects/${project._id}/milestones/${milestone._id}/sprints/${sprint._id}/tasks/${task._id}`
    );
  };

  return (
    <div>
      <div className="flex justify-end gap-3 mb-4">
        {isAdmin && (
          <button
            onClick={() => setMilestoneModalOpen(true)}
            className="flex items-center gap-2 border border-[#E5E7EB] px-4 py-2 rounded-lg bg-white hover:bg-gray-50 text-sm cursor-pointer"
          >
            <Plus size={16} /> Add Milestone
          </button>
        )}

        <div className="relative" ref={ref}>
          <button
            onClick={() => setCreateOpen(!createOpen)}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 text-sm cursor-pointer"
          >
            <Plus size={16} /> Create
          </button>

          {createOpen && (
            <div className="absolute right-0 z-50 mt-1 w-36 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
              <div
                onClick={() => {
                  setCreateOpen(false);
                  setTaskModalOpen(true);
                }}
                className="px-4 py-2.5 hover:bg-purple-50 cursor-pointer text-sm"
              >
                Task
              </div>

              {isAdmin && (
                <div
                  onClick={() => {
                    setCreateOpen(false);
                    setSprintModalOpen(true);
                  }}
                  className="px-4 py-2.5 hover:bg-purple-50 cursor-pointer text-sm"
                >
                  Sprint
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {milestones.length > 0 ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {milestones.map((m) => (
            <MilestoneColumn
              key={m._id}
              milestone={m}
              onTaskClick={(sprint, task) => handleTaskClick(m, sprint, task)}
            />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-gray-300 rounded-xl py-16 text-center">
          <p className="text-gray-500 text-sm">
            {isAdmin
              ? "No milestones yet. Add a milestone to start planning this project."
              : "No milestones have been added to this project yet."}
          </p>
        </div>
      )}

      {isAdmin && (
        <CreateMilestoneModal
          open={milestoneModalOpen}
          setOpen={setMilestoneModalOpen}
          projectId={project._id}
        />
      )}

      {isAdmin && sprintModalOpen && (
        <CreateSprintModal
          open={sprintModalOpen}
          setOpen={setSprintModalOpen}
          projectId={project._id}
          milestones={milestones}
        />
      )}

      {taskModalOpen && <CreateTaskModal
        open={taskModalOpen}
        setOpen={setTaskModalOpen}
        projectId={project._id}
        milestones={milestones}
      />}
    </div>
  );
}

export default ProjectPlanningTab;
