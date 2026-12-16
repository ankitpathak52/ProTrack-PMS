import { useState } from "react";
import { Plus, X } from "lucide-react";
import { useProjects } from "../../hooks/useProjects";

function Milestone({

  setStep,
  setShowSuccess,
  projectData,
  setProjectData,

}) {

  const { createProject } = useProjects();

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    const { name, value } = e.target;

    setProjectData({

      ...projectData,
      [name]: value,

    });

  };

  const handleRemoveMilestone = () => {

    setProjectData({
      ...projectData,
      milestoneName: "",
      milestoneDescription: "",
    });

  };

  const handleCreateProject = async () => {

    if (
      !projectData.milestoneName ||
      !projectData.milestoneDescription
    ) {

      setError("Please fill all required fields.");

      return;

    }

    setLoading(true);

    setError("");
  const payload = {
  projectName: projectData.projectName,
  industry: projectData.industry,
  service: projectData.service,
  projectType: projectData.projectType,
  description: projectData.description,
  startDate: projectData.startDate,
  endDate: projectData.endDate,
  pointOfContact: projectData.pointOfContact,
  projectManager: projectData.projectManager,

  // ⭐ Add this
  teamMembers: projectData.teamMembers,

  milestone: {
    name: projectData.milestoneName,
    description: projectData.milestoneDescription,
  },
};

    try {

      await createProject(payload);

      setShowSuccess(true);

    } catch (err) {

      setError(
        err.message || "Could not create project. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-8 flex flex-col flex-1 h-full">

      {/* Add Milestone header */}

      <div className="flex items-center gap-2 text-gray-700 font-medium">

        <Plus size={18} />
        <span>Add Milestone</span>

      </div>

      {/* Milestone Card */}

      <div className="mt-4 border border-gray-200 rounded-xl p-4 sm:p-5">

        <div className="flex justify-between items-center">

          <label className="block text-sm font-medium text-gray-700">

            Milestone Name

          </label>

          <button
            type="button"
            onClick={handleRemoveMilestone}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>

        </div>

        <input
          type="text"
          name="milestoneName"
          value={projectData.milestoneName}
          onChange={handleChange}
          placeholder="Discovery & Research"
          className="w-full h-12 mt-2 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
        />

        {/* Description */}

        <div className="mt-5">

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Description

          </label>

          <textarea
            name="milestoneDescription"
            rows={3}
            value={projectData.milestoneDescription}
            onChange={handleChange}
            placeholder="Type milestone description here..."
            className="w-full rounded-xl border border-gray-300 px-4 py-3 resize-none outline-none focus:border-purple-600"
          />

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
            onClick={handleCreateProject}
            disabled={loading}
            className="order-1 sm:order-2 h-12 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >

            {loading ? "Creating..." : "Create"}

          </button>

          <button
            type="button"
            onClick={() => setStep(1)}
            className="order-2 sm:order-1 h-12 rounded-xl border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition"
          >

            Previous

          </button>

        </div>

      </div>

    </div>

  );

}

export default Milestone;
