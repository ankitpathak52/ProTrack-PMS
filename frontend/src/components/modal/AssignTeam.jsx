import { useEffect, useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { useEmployees } from "../../hooks/useEmployees";

function CustomSelect({ label, name, value, options, onChange }) {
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
                  onChange({ target: { name, value: opt.value } });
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

function AssignTeam({
  setStep,
  projectData,
  setProjectData,
}) {
  const { employees, fetchEmployees } = useEmployees();

  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployees({
      limit: 100,
    });
  }, [fetchEmployees]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProjectData({
      ...projectData,
      [name]: value,
    });
  };

  const handleTeamMemberChange = (employeeId) => {
    const selectedMembers = projectData.teamMembers || [];

    if (selectedMembers.includes(employeeId)) {
      setProjectData({
        ...projectData,
        teamMembers: selectedMembers.filter(
          (id) => id !== employeeId
        ),
      });
    } else {
      setProjectData({
        ...projectData,
        teamMembers: [...selectedMembers, employeeId],
      });
    }
  };

  const handleNext = () => {
    if (
      !projectData.pointOfContact ||
      !projectData.projectManager
    ) {
      setError(
        "Please select Point Of Contact and Project Manager."
      );
      return;
    }

    if (
      !projectData.teamMembers ||
      projectData.teamMembers.length === 0
    ) {
      setError("Please select at least one Team Member.");
      return;
    }

    setError("");
    setStep(2);
  };

  const employeeOptions = employees.map((emp) => ({
    value: emp.id,
    label: emp.name,
  }));

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-8 flex flex-col flex-1 h-full">

      <CustomSelect
        label="Point Of Contact"
        name="pointOfContact"
        value={projectData.pointOfContact}
        onChange={handleChange}
        options={employeeOptions}
      />

      <CustomSelect
        label="Project Manager"
        name="projectManager"
        value={projectData.projectManager}
        onChange={handleChange}
        options={employeeOptions}
      />

      {/* Team Members */}
      <div className="mt-5">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Team Members
        </label>

        <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-300 p-3 space-y-3">
          {employees.map((emp) => (
            <label
              key={emp.id}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={projectData.teamMembers?.includes(emp.id)}
                onChange={() => handleTeamMemberChange(emp.id)}
                className="h-4 w-4 text-purple-600"
              />

              <span className="text-sm text-gray-700">
                {emp.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="mt-4 text-sm text-red-500">
          {error}
        </p>
      )}

      {/* Footer */}
      <div className="border-t border-gray-200 mt-auto pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <button
            type="button"
            onClick={handleNext}
            className="order-1 sm:order-2 h-12 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition"
          >
            Next
          </button>

          <button
            type="button"
            onClick={() => setStep(0)}
            className="order-2 sm:order-1 h-12 rounded-xl border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            Previous
          </button>

        </div>
      </div>

    </div>
  );
}

export default AssignTeam;
