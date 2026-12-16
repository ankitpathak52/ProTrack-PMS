import { useState } from "react";
import { X } from "lucide-react";
import { useProfile } from "../hooks/useProfile";

function UpdateProfileModal({ open, setOpen }) {

  const { user, updateProfile } = useProfile();

  const [formData, setFormData] = useState(() => ({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  }));

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

  };

  const handleSave = async () => {

    if (!formData.name || !formData.email) {
      setError("Name and email are required.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {

      await updateProfile(formData);
      setSuccess("Profile updated successfully.");

    } catch (err) {

      setError(err.message || "Could not update profile. Please try again.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-center justify-center">

      <div className="w-[440px] bg-white rounded-2xl shadow-2xl p-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-xl font-semibold">
            Update Profile
          </h2>

          <button
            onClick={() => setOpen(false)}
            className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center"
          >
            <X size={18} />
          </button>

        </div>

        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full h-12 border border-gray-300 rounded-xl px-4 outline-none focus:border-purple-600"
          />

        </div>

        <div className="mt-5">

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
       <input
           type="email"
           name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={user?.role !== "ADMIN"}
            className={`w-full h-12 rounded-xl px-4 outline-none border ${
             user?.role === "ADMIN"
            ? "border-gray-300 focus:border-purple-600"
             : "border-gray-200 bg-gray-100 text-gray-500 cursor-not-allowed"
  }`}
/>
        </div>

        <div className="mt-5">

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone
          </label>

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full h-12 border border-gray-300 rounded-xl px-4 outline-none focus:border-purple-600"
          />

        </div>

        {error && (
          <p className="text-red-500 text-sm mt-4">
            {error}
          </p>
        )}

        {success && (
          <p className="text-green-600 text-sm mt-4">
            {success}
          </p>
        )}

        <div className="border-t border-gray-200 mt-8 pt-6">

          <div className="grid grid-cols-2 gap-4">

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
              className="h-12 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default UpdateProfileModal;
