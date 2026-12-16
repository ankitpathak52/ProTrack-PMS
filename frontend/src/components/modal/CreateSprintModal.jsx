import { useEffect, useRef, useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { useEmployees } from "../../hooks/useEmployees";
import { useProjects } from "../../hooks/useProjects";

function CustomSelect({ label, value, options, onChange, placeholder }) {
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
          onClick={() => setOpen(!open)}
          className="w-full h-12 rounded-xl border border-gray-300 px-4 flex items-center justify-between outline-none focus:border-purple-600"
        >
          <span className={selectedLabel ? "text-gray-900" : "text-gray-400"}>
            {selectedLabel || placeholder}
          </span>
          <ChevronDown size={18} className="text-gray-400" />
        </button>

        {open && (
          <div className="absolute z-50 mt-1 w-full max-h-56 overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-lg">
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

function CreateSprintModal({ open, setOpen, projectId, milestones, defaultMilestoneId }) {
  const { employees, fetchEmployees } = useEmployees();
  const { addSprint } = useProjects();

  const [milestoneId, setMilestoneId] = useState(defaultMilestoneId || "");
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [requirement, setRequirement] = useState("");
  const [assignedTeam, setAssignedTeam] = useState([]);
  const [teamPickerOpen, setTeamPickerOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEmployees({ limit: 100 });
  }, [fetchEmployees]);

  if (!open) return null;

  const milestoneOptions = milestones.map((m) => ({ value: m._id, label: m.name }));

  const toggleMember = (id) => {
    setAssignedTeam((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleCreate = async () => {
    if (!milestoneId || !name) {
      setError("Please select a milestone and enter a sprint name.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await addSprint(projectId, milestoneId, {
        name,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        requirement,
        assignedTeam,
      });
      setOpen(false);
    } catch (err) {
      setError(err.message || "Could not create sprint.");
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
          <h2 className="text-xl font-semibold">Create sprint</h2>
        </div>

        <CustomSelect
          label="Milestone"
          value={milestoneId}
          onChange={setMilestoneId}
          options={milestoneOptions}
          placeholder="Select milestone of this sprint"
        />

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type a sprint name here"
            className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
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
              End date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
            />
          </div>
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Requirement
          </label>
          <textarea
            rows={4}
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            placeholder="Type the requirements of this sprint to be considered by team..."
            className="w-full rounded-xl border border-gray-300 px-4 py-3 resize-none outline-none focus:border-purple-600"
          />
        </div>

        <div className="mt-5 relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Assign to
          </label>
          <button
            type="button"
            onClick={() => setTeamPickerOpen(!teamPickerOpen)}
            className="w-full h-12 rounded-xl border border-gray-300 px-4 flex items-center justify-between outline-none focus:border-purple-600"
          >
            <span className={assignedTeam.length ? "text-gray-900" : "text-gray-400"}>
              {assignedTeam.length ? `${assignedTeam.length} member(s) selected` : "Select team"}
            </span>
            <ChevronDown size={18} className="text-gray-400" />
          </button>

          {teamPickerOpen && (
            <div className="absolute z-50 mt-1 w-full max-h-48 overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-lg p-3 space-y-3">
              {employees.map((emp) => (
                <label key={emp.id} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={assignedTeam.includes(emp.id)}
                    onChange={() => toggleMember(emp.id)}
                    className="h-4 w-4 text-purple-600"
                  />
                  <span className="text-sm text-gray-700">{emp.name}</span>
                </label>
              ))}
            </div>
          )}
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

export default CreateSprintModal;
