import { useState } from "react";
import { X } from "lucide-react";
import { useEmployees } from "../../hooks/useEmployees";

function CreateEmployeeModal({ open, setOpen }) {

  const { createEmployee } = useEmployees();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    designation: "",
    department: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setError("");
  };

  const resetAndClose = () => {

    setFormData({
      name: "",
      email: "",
      password: "",
      phone: "",
      designation: "",
      department: "",
    });

    setError("");
    setOpen(false);

  };

  const handleCreate = async () => {

    const { name, email, password } = formData;

    if (!name || !email || !password) {
      setError("Name, email and password are required.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setError("");

    try {

      await createEmployee(formData);
      resetAndClose();

    } catch (err) {

      setError(err.message || "Could not create employee.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-center justify-center">

      <div className="w-[460px] bg-white rounded-2xl shadow-2xl p-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-xl font-semibold">
            Add Employee
          </h2>

          <button
            onClick={resetAndClose}
            className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center"
          >
            <X size={18} />
          </button>

        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            className="w-full h-12 border border-gray-300 rounded-xl px-4 outline-none focus:border-purple-600"
          />
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            name="email"
            placeholder="employee@company.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full h-12 border border-gray-300 rounded-xl px-4 outline-none focus:border-purple-600"
          />
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <input
            type="password"
            name="password"
            placeholder="********"
            value={formData.password}
            onChange={handleChange}
            className="w-full h-12 border border-gray-300 rounded-xl px-4 outline-none focus:border-purple-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-5">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Designation</label>
            <input
              type="text"
              name="designation"
              placeholder="Software Engineer"
              value={formData.designation}
              onChange={handleChange}
              className="w-full h-12 border border-gray-300 rounded-xl px-4 outline-none focus:border-purple-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
            <input
              type="text"
              name="department"
              placeholder="Engineering"
              value={formData.department}
              onChange={handleChange}
              className="w-full h-12 border border-gray-300 rounded-xl px-4 outline-none focus:border-purple-600"
            />
          </div>

        </div>

        {error && (
          <p className="text-red-500 text-sm mt-4">{error}</p>
        )}

        <div className="border-t border-gray-200 mt-8 pt-6">
          <div className="grid grid-cols-2 gap-4">

            <button
              type="button"
              onClick={resetAndClose}
              className="h-12 rounded-xl border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleCreate}
              disabled={loading}
              className="h-12 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating..." : "Create Employee"}
            </button>

          </div>
        </div>

      </div>

    </div>

  );

}

export default CreateEmployeeModal;
