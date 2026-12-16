import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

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

  return (
    <div className="mt-5" ref={ref}>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full h-12 rounded-xl border border-gray-300 px-4 flex items-center justify-between outline-none focus:border-purple-600"
        >
          <span className={value ? "text-gray-900" : "text-gray-400"}>
            {value || `Select ${label}`}
          </span>
          <ChevronDown size={18} className="text-gray-400" />
        </button>

        {open && (
          <div className="absolute z-50 mt-1 w-full max-h-56 overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-lg">
            {options.map((opt) => (
              <div
                key={opt}
                onClick={() => {
                  onChange({ target: { name, value: opt } });
                  setOpen(false);
                }}
                className="px-4 py-3 hover:bg-purple-50 cursor-pointer text-sm"
              >
                {opt}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BasicDetails({

  setStep,
  setOpenModal,
  projectData,
  setProjectData,

}) {

  const [error, setError] = useState("");

  const handleChange = (e) => {

    const { name, value } = e.target;

    setProjectData({
      ...projectData,
      [name]: value,
    });

  };

  const handleNext = () => {

    if (
      !projectData.projectName ||
      !projectData.industry ||
      !projectData.service ||
      !projectData.projectType ||
      !projectData.description ||
      !projectData.startDate ||
      !projectData.endDate
    ) {

      setError("Please fill all required fields.");

      return;

    }

    setError("");

    setStep(1);

  };

  return (

    <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-8 flex flex-col flex-1 h-full">

      {/* Project Name */}

      <div>

        <label className="block text-sm font-medium text-gray-700 mb-2">

          Project Name

        </label>

        <input
          type="text"
          name="projectName"
          value={projectData.projectName}
          onChange={handleChange}
          placeholder="Enter project name"
          className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
        />

      </div>

      <CustomSelect
        label="Industry"
        name="industry"
        value={projectData.industry}
        onChange={handleChange}
        options={["Information Technology", "Healthcare", "Finance", "Education"]}
      />

      <CustomSelect
        label="Service"
        name="service"
        value={projectData.service}
        onChange={handleChange}
        options={["Web Development", "Mobile Development", "UI / UX Design"]}
      />

      <CustomSelect
        label="Project Type"
        name="projectType"
        value={projectData.projectType}
        onChange={handleChange}
        options={["Internal", "Client", "Maintenance"]}
      />

      {/* Description */}

      <div className="mt-5">

        <label className="block text-sm font-medium text-gray-700 mb-2">

          Project Description

        </label>

        <textarea
          name="description"
          rows={3}
          value={projectData.description}
          onChange={handleChange}
          placeholder="Write project description..."
          className="w-full rounded-xl border border-gray-300 px-4 py-3 resize-none outline-none focus:border-purple-600"
        />

      </div>
            {/* Dates */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">

        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Start Date

          </label>

          <input
            type="date"
            name="startDate"
            value={projectData.startDate}
            onChange={handleChange}
            className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
          />

        </div>

        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Target Delivery Date

          </label>

          <input
            type="date"
            name="endDate"
            value={projectData.endDate}
            onChange={handleChange}
            className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
          />

        </div>

      </div>

      {/* Error */}

      {error && (

        <p className="mt-4 text-sm text-red-500">

          {error}

        </p>

      )}

      {/* Footer Buttons */}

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
            onClick={() => setOpenModal(false)}
            className="order-2 sm:order-1 h-12 rounded-xl border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition"
          >

            Cancel

          </button>

        </div>

      </div>

    </div>

  );

}

export default BasicDetails;