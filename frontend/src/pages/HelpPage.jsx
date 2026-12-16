import { useState } from "react";
import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const FAQS = [
  {
    q: "How do I assign a client to a project?",
    a: "Open a project, go to the Overview tab, and click 'Assign Client'. You can pick an existing client or create a new one. A project can also be left without a client.",
  },
  {
    q: "How do I assign a team to a project?",
    a: "Open a project, go to the Team tab, and click 'Assign Team' to set the Project Manager, Point of Contact, and Team Members.",
  },
  {
    q: "How do milestones, sprints, and tasks work?",
    a: "Every project can have multiple Milestones. Each Milestone has Sprints, and each Sprint has Tasks. Use the Planning tab to create and manage all three.",
  },
  {
    q: "Where can I see full task details?",
    a: "Click any task card in the Planning tab — it opens a dedicated Task Overview page with full details and lets you update its status.",
  },
  {
    q: "I forgot my password, what do I do?",
    a: "Contact your workspace admin to reset your password from the Employees section, or reach out to support below.",
  },
];

function HelpPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <div className="flex-1 overflow-y-auto p-2 sm:p-3">
          <h1 className="text-2xl font-semibold text-gray-800">Help & Support</h1>
          <p className="text-sm text-gray-500 mt-1">Answers to common questions about ProTrack.</p>

          <div className="max-w-2xl mt-6 space-y-2">
            {FAQS.map((item, i) => (
              <div key={item.q} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left cursor-pointer"
                >
                  <span className="text-sm font-medium text-gray-800">{item.q}</span>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openIndex === i && (
                  <p className="px-4 pb-4 text-sm text-gray-600 leading-6">{item.a}</p>
                )}
              </div>
            ))}
          </div>

          <div className="max-w-2xl mt-8 bg-white border border-gray-200 rounded-2xl p-6">
            <p className="text-sm font-medium text-gray-800">Still need help?</p>
            <p className="text-sm text-gray-500 mt-1">Reach out and we'll get back to you shortly.</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <a
                href="mailto:support@protrack.app"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white text-sm hover:bg-purple-700"
              >
                <Mail size={16} /> Email Support
              </a>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                <MessageCircle size={16} /> Start a Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HelpPage;
