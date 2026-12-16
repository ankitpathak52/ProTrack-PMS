import { useState } from "react";
import { X } from "lucide-react";
import { projectService } from "../../services/projectService";

const INDUSTRIES = ["Information Technology", "Healthcare", "Finance", "Education"];
const SERVICES = ["Web Development", "Mobile Development", "UI / UX Design"];
const TYPES = ["Internal", "Client", "Maintenance"];
const STAGES = ["Planning", "Execution", "On Hold", "Completed"];

const toDateInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : "");

const withCurrent = (list, value) =>
  value && !list.includes(value) ? [value, ...list] : list;

function Field({ label, children }) {
  return (
    <div className="mt-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full h-11 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600 bg-white";

function EditProjectModal({ open, setOpen, project, onUpdated }) {
  const [form, setForm] = useState(() => ({
    projectName: project.projectName || "",
    industry: project.industry || "",
    service: project.service || "",
    projectType: project.projectType || "",
    description: project.description || "",
    startDate: toDateInput(project.startDate),
    endDate: toDateInput(project.endDate),
    stage: project.stage || "Planning",
  }));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!form.projectName || form.projectName.trim().length < 2) {
      setError("Project name must be at least 2 characters.");
      return;
    }

    if (form.startDate && form.endDate && form.endDate < form.startDate) {
      setError("End date cannot be before start date.");
      return;
    }

    const payload = {
      projectName: form.projectName.trim(),
      industry: form.industry,
      service: form.service,
      projectType: form.projectType,
      description: form.description,
      stage: form.stage,
    };

    if (form.startDate) payload.startDate = form.startDate;
    if (form.endDate) payload.endDate = form.endDate;

    setLoading(true);
    setError("");

    try {
      await projectService.updateProject(project._id, payload);
      onUpdated();
      setOpen(false);
    } catch (err) {
      setError(err.message || "Could not update project.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-[520px] max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Edit Project</h2>
          <button
            onClick={() => setOpen(false)}
            className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <Field label="Project Name">
          <input
            name="projectName"
            value={form.projectName || ""}
            onChange={handleChange}
            className={inputClass}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Industry">
            <select name="industry" value={form.industry || ""} onChange={handleChange} className={inputClass}>
              {withCurrent(INDUSTRIES, form.industry).map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>

          <Field label="Service">
            <select name="service" value={form.service || ""} onChange={handleChange} className={inputClass}>
              {withCurrent(SERVICES, form.service).map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>

          <Field label="Type">
            <select name="projectType" value={form.projectType || ""} onChange={handleChange} className={inputClass}>
              {withCurrent(TYPES, form.projectType).map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>

          <Field label="Stage">
            <select name="stage" value={form.stage || "Planning"} onChange={handleChange} className={inputClass}>
              {STAGES.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>

          <Field label="Start Date">
            <input type="date" name="startDate" value={form.startDate || ""} onChange={handleChange} className={inputClass} />
          </Field>

          <Field label="Target Delivery">
            <input type="date" name="endDate" value={form.endDate || ""} onChange={handleChange} className={inputClass} />
          </Field>
        </div>

        <Field label="Description">
          <textarea
            name="description"
            rows={3}
            value={form.description || ""}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 resize-none outline-none focus:border-purple-600"
          />
        </Field>

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

        <div className="grid grid-cols-2 gap-4 mt-6">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-11 rounded-xl border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            className="h-11 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProjectModal;
