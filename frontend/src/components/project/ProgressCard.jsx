import { useState } from "react";
import { Pencil } from "lucide-react";
import { projectService } from "../../services/projectService";

function ProgressCard({ project, canEdit, onUpdated }) {
  const current = project.progress ?? 0;

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(current);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startEdit = () => {
    setValue(current);
    setError("");
    setEditing(true);
  };

  const handleSave = async () => {
    setLoading(true);
    setError("");

    try {
      await projectService.updateProgress(project._id, Number(value));
      onUpdated();
      setEditing(false);
    } catch (err) {
      setError(err.message || "Could not update progress.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-[#E5E7EB] rounded-xl p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500">Progress</p>

        {canEdit && !editing && (
          <button
            onClick={startEdit}
            title="Update progress"
            className="text-gray-400 hover:text-purple-600 cursor-pointer"
          >
            <Pencil size={13} />
          </button>
        )}
      </div>

      {!editing ? (
        <>
          <p className="text-2xl font-semibold mt-1">{current}%</p>
          <div className="w-full h-1.5 bg-gray-200 rounded-full mt-2">
            <div
              className="h-1.5 bg-purple-600 rounded-full"
              style={{ width: `${current}%` }}
            />
          </div>
        </>
      ) : (
        <div className="mt-1">
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              max={100}
              value={value}
              onChange={(e) =>
                setValue(Math.min(100, Math.max(0, Number(e.target.value) || 0)))
              }
              className="w-16 h-8 rounded-lg border border-gray-300 px-2 text-sm outline-none focus:border-purple-600"
            />
            <span className="text-sm text-gray-500">%</span>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full mt-3 accent-purple-600 cursor-pointer"
          />

          {error && <p className="text-xs text-red-500 mt-1">{error}</p>}

          <div className="flex gap-2 mt-2">
            <button
              onClick={() => setEditing(false)}
              className="flex-1 h-8 rounded-lg border border-gray-300 text-xs text-gray-600 hover:bg-gray-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex-1 h-8 rounded-lg bg-purple-600 text-white text-xs hover:bg-purple-700 disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProgressCard;