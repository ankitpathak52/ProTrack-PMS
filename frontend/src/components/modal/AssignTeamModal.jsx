import { useEffect, useRef, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { useEmployees } from "../../hooks/useEmployees";
import { useProjects } from "../../hooks/useProjects";

function CustomSelect({ label, value, options, onChange }) {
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
    <div className="mt-5" ref={ref}>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full h-12 rounded-xl border border-gray-300 px-4 flex items-center justify-between outline-none focus:border-purple-600"
        >
          <span className={selectedLabel ? "text-gray-900" : "text-gray-400"}>
            {selectedLabel || `Select ${label}`}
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

function AssignTeamModal({ open, setOpen, project }) {
  const { employees, fetchEmployees } = useEmployees();
  const { assignTeam } = useProjects();

  const [pointOfContact, setPointOfContact] = useState(project?.pointOfContact?._id || "");
  const [projectManager, setProjectManager] = useState(project?.projectManager?._id || "");
  const [teamMembers, setTeamMembers] = useState(() => (project?.teamMembers || []).map((m) => m._id));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEmployees({ limit: 100 });
  }, [fetchEmployees]);

  if (!open) return null;

  const toggleMember = (id) => {
    setTeamMembers((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const employeeOptions = employees.map((emp) => ({ value: emp.id, label: emp.name }));

  const handleSave = async () => {
    if (!projectManager) {
      setError("Please assign a Project Manager.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await assignTeam(project._id, {
        pointOfContact: pointOfContact || undefined,
        projectManager,
        teamMembers,
      });
      setOpen(false);
    } catch (err) {
      setError(err.message || "Could not assign team.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-[500px] max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-semibold">Assign Project Manager & Team</h2>
          <button
            onClick={() => setOpen(false)}
            className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center"
          >
            <X size={18} />
          </button>
        </div>

        <CustomSelect
          label="Project Manager"
          value={projectManager}
          onChange={setProjectManager}
          options={employeeOptions}
        />

        <CustomSelect
          label="Point Of Contact"
          value={pointOfContact}
          onChange={setPointOfContact}
          options={employeeOptions}
        />

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Team Members
          </label>

          <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-300 p-3 space-y-3">
            {employees.map((emp) => (
              <label key={emp.id} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={teamMembers.includes(emp.id)}
                  onChange={() => toggleMember(emp.id)}
                  className="h-4 w-4 text-purple-600"
                />
                <span className="text-sm text-gray-700">{emp.name}</span>
              </label>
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
            onClick={handleSave}
            disabled={loading}
            className="h-12 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AssignTeamModal;
