import { useEffect, useRef, useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { useEmployees } from "../../hooks/useEmployees";
import { useProjects } from "../../hooks/useProjects";

function CustomSelect({ label, value, options, onChange, placeholder, disabled, emptyMessage }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedLabel = options.find((o) => o.value === value)?.label;

  return (
    <div ref={ref}>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen(!open)}
          className="w-full h-12 rounded-xl border border-gray-300 px-4 flex items-center justify-between outline-none focus:border-purple-600 disabled:bg-gray-100 disabled:cursor-not-allowed"
        >
          <span className={selectedLabel ? "text-gray-900" : "text-gray-400"}>
            {selectedLabel || placeholder}
          </span>
          <ChevronDown size={18} className="text-gray-400" />
        </button>

        {open && !disabled && (
          <div className="absolute z-50 mt-1 w-full max-h-56 overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-lg">
            {options.length === 0 && (
              <p className="px-4 py-3 text-sm text-gray-400">{emptyMessage || "No options available."}</p>
            )}
            {options.map((opt) => (
              <div
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className="px-4 py-3 hover:bg-purple-50 cursor-pointer text-sm"
              >
                {opt.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CreateTaskModal({ open, setOpen, projectId, milestones, defaultMilestoneId, defaultSprintId }) {
  const { employees, fetchEmployees } = useEmployees();
  const { addTask } = useProjects();

  const [milestoneId, setMilestoneId] = useState(defaultMilestoneId || "");
  const [sprintId, setSprintId] = useState(defaultSprintId || "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [assignedTo, setAssignedTo] = useState([]);
  const [assigneePickerOpen, setAssigneePickerOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEmployees({ limit: 100 });
  }, [fetchEmployees]);

  if (!open) return null;

  const milestoneOptions = milestones.map((m) => ({
    value: String(m._id ?? m.id),
    label: m.name,
  }));
  const sprintOptions = milestones.flatMap((milestone) =>
    (milestone.sprints || []).map((sprint) => ({
      value: String(sprint._id ?? sprint.id),
      label: `${sprint.name} (${milestone.name})`,
      milestoneId: String(milestone._id ?? milestone.id),
    }))
  );

  const toggleAssignee = (id) => {
    setAssignedTo((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleCreate = async () => {
    if (!milestoneId || !sprintId || !title) {
      setError("Please select milestone, sprint and enter a task name.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await addTask(projectId, milestoneId, sprintId, {
        title,
        description,
        startDate: startDate || undefined,
        dueDate: dueDate || undefined,
        priority,
        assignedTo,
      });
      setOpen(false);
    } catch (err) {
      setError(err.message || "Could not create task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-[500px] max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
            <Plus size={18} className="text-purple-600" />
          </div>
          <h2 className="text-xl font-semibold">Create task</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <CustomSelect
            label="Milestone"
            value={milestoneId}
            onChange={(v) => {
              setMilestoneId(v);
              setSprintId("");
            }}
            options={milestoneOptions}
            placeholder="Select milestone"
          />

          <CustomSelect
            label="Sprint"
            value={sprintId}
            onChange={(value) => {
              const selectedSprint = sprintOptions.find((sprint) => sprint.value === value);
              setSprintId(value);
              if (selectedSprint) setMilestoneId(selectedSprint.milestoneId);
            }}
            options={sprintOptions}
            placeholder={sprintOptions.length ? "Select sprint" : "No sprints available"}
            emptyMessage="Create a sprint in a milestone before adding tasks."
          />
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Task Name
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Create PRD Draft 1"
            className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
          />
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Add Description
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Type task description here..."
            className="w-full rounded-xl border border-gray-300 px-4 py-3 resize-none outline-none focus:border-purple-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Due date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
            />
          </div>
        </div>

        <div className="mt-5 relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Assign to
          </label>
          <button
            type="button"
            onClick={() => setAssigneePickerOpen(!assigneePickerOpen)}
            className="w-full h-12 rounded-xl border border-gray-300 px-4 flex items-center justify-between outline-none focus:border-purple-600"
          >
            <span className={assignedTo.length ? "text-gray-900" : "text-gray-400"}>
              {assignedTo.length ? `${assignedTo.length} member(s) selected` : "Select team member"}
            </span>
            <ChevronDown size={18} className="text-gray-400" />
          </button>

          {assigneePickerOpen && (
            <div className="absolute z-50 mt-1 w-full max-h-48 overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-lg p-3 space-y-3">
              {employees.map((emp) => (
                <label key={emp.id} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={assignedTo.includes(emp.id)}
                    onChange={() => toggleAssignee(emp.id)}
                    className="h-4 w-4 text-purple-600"
                  />
                  <span className="text-sm text-gray-700">{emp.name}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
          <div className="flex gap-2">
            {["Low", "Medium", "High"].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={`px-4 py-2 rounded-full text-sm font-medium border cursor-pointer transition ${
                  priority === p
                    ? "bg-purple-600 text-white border-purple-600"
                    : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

        <div className="grid grid-cols-2 gap-4 mt-8">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-12 rounded-xl border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleCreate}
            disabled={loading}
            className="h-12 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateTaskModal;
