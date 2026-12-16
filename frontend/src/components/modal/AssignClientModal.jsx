import { useEffect, useRef, useState } from "react";
import { ChevronDown, X, Plus } from "lucide-react";
import { useClients } from "../../hooks/useClients";
import { useProjects } from "../../hooks/useProjects";

function AssignClientModal({ open, setOpen, projectId }) {
  const { clients, fetchClients, createClient } = useClients();
  const { assignClient } = useProjects();

  const [clientId, setClientId] = useState("");
  const [selectOpen, setSelectOpen] = useState(false);
  const [showNewClientForm, setShowNewClientForm] = useState(false);
  const [newClient, setNewClient] = useState({ name: "", company: "", email: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setSelectOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!open) return null;

  const selectedLabel = clients.find((c) => c._id === clientId)?.name;

  const handleAssign = async () => {
    if (!clientId) {
      setError("Please select a client for this project.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await assignClient(projectId, clientId);
      setOpen(false);
    } catch (err) {
      setError(err.message || "Could not assign client.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateClient = async () => {
    if (!newClient.name) {
      setError("Client name is required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const created = await createClient(newClient);
      setClientId(created._id);
      setShowNewClientForm(false);
    } catch (err) {
      setError(err.message || "Could not create client.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-[460px] bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Assign Client</h2>
          <button
            onClick={() => setOpen(false)}
            className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center"
          >
            <X size={18} />
          </button>
        </div>

        {!showNewClientForm ? (
          <>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client
            </label>

            <div className="relative" ref={ref}>
              <button
                type="button"
                onClick={() => setSelectOpen(!selectOpen)}
                className="w-full h-12 rounded-xl border border-gray-300 px-4 flex items-center justify-between outline-none focus:border-purple-600"
              >
                <span className={selectedLabel ? "text-gray-900" : "text-gray-400"}>
                  {selectedLabel || "Select Client for this project"}
                </span>
                <ChevronDown size={18} className="text-gray-400" />
              </button>

              {selectOpen && (
                <div className="absolute z-50 mt-1 w-full max-h-56 overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-lg">
                  {clients.length === 0 && (
                    <div className="px-4 py-3 text-sm text-gray-400">
                      No clients yet
                    </div>
                  )}

                  {clients.map((c) => (
                    <div
                      key={c._id}
                      onClick={() => {
                        setClientId(c._id);
                        setSelectOpen(false);
                      }}
                      className="px-4 py-3 hover:bg-purple-50 cursor-pointer text-sm"
                    >
                      {c.name}
                      {c.company ? ` — ${c.company}` : ""}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setShowNewClientForm(true);
                setError("");
              }}
              className="mt-3 flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 cursor-pointer"
            >
              <Plus size={14} /> Add new client
            </button>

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
                onClick={handleAssign}
                disabled={loading}
                className="h-12 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition disabled:opacity-60 cursor-pointer"
              >
                {loading ? "Assigning..." : "Assign"}
              </button>
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client Name
              </label>
              <input
                type="text"
                value={newClient.name}
                onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                placeholder="Acme Corp"
                className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company
              </label>
              <input
                type="text"
                value={newClient.company}
                onChange={(e) => setNewClient({ ...newClient, company: e.target.value })}
                placeholder="Company name"
                className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={newClient.email}
                onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                placeholder="client@company.com"
                className="w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-purple-600"
              />
            </div>

            {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

            <div className="grid grid-cols-2 gap-4 mt-8">
              <button
                type="button"
                onClick={() => setShowNewClientForm(false)}
                className="h-12 rounded-xl border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer"
              >
                Back
              </button>

              <button
                type="button"
                onClick={handleCreateClient}
                disabled={loading}
                className="h-12 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition disabled:opacity-60 cursor-pointer"
              >
                {loading ? "Saving..." : "Save Client"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AssignClientModal;
