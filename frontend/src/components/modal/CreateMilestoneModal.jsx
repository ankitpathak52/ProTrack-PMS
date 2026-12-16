import { useState } from "react";
import { X, Plus } from "lucide-react";
import { useProjects } from "../../hooks/useProjects";

function CreateMilestoneModal({ open, setOpen, projectId }) {
  const { addMilestone } = useProjects();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setName("");
    setDescription("");
    setError("");
    setOpen(false);
  };

  const handleCreate = async () => {
    if (!name) {
      setError("Milestone name is required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await addMilestone(projectId, { name, description });
      handleClose();
    } catch (err) {
      setError(err.message || "Could not create milestone.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-[460px] bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <Plus size={18} className="text-purple-600" />
            </div>
            <h2 className="text-xl font-semibold">Create Milestone</h2>
          </div>
          <button
            onClick={handleClose}
            className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Discovery and Audit"
            className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
          />
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the goal of this milestone..."
            className="w-full rounded-xl border border-gray-300 px-4 py-3 resize-none outline-none focus:border-purple-600"
          />
        </div>

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

        <div className="grid grid-cols-2 gap-4 mt-8">
          <button
            type="button"
            onClick={handleClose}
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

export default CreateMilestoneModal;
