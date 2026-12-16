import { useState, useEffect } from "react";
import { X, Plus } from "lucide-react";

import BasicDetails from "./BasicDetails";
import AssignTeam from "./AssignTeam";
import Milestone from "./Milestone";
import SuccessModal from "./SuccessModal";

function CreateProjectModal({

  openModal,
  setOpenModal,

}) {

  const [step, setStep] = useState(0);

  const [showSuccess, setShowSuccess] = useState(false);

 const [projectData, setProjectData] = useState({

  projectName: "",
  industry: "",
  service: "",
  projectType: "",
  description: "",
  startDate: "",
  endDate: "",
  pointOfContact: "",
  projectManager: "",
  teamMembers: [],
  milestoneName: "",
  milestoneDescription: "",

  });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  if (!openModal) return null;

  const stepLabels = ["Basic Details", "Assign Team", "Milestone"];

  return (

    <>

      <div className="fixed inset-0 z-50 bg-black/40 flex justify-center items-center p-0 sm:p-6">

        <div className="w-full h-full sm:h-auto sm:w-[500px] md:w-[760px] sm:min-h-[620px] max-h-full sm:max-h-[90vh] bg-white sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">

          <div className="flex justify-between items-start px-4 sm:px-8 py-4 sm:py-6 border-b border-gray-200">

            <div className="flex gap-3 sm:gap-4">

              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                <Plus size={20} className="text-purple-600" />
              </div>

              <div>
                <h2 className="text-lg sm:text-2xl font-semibold">Create Project</h2>
                <p className="sm:hidden text-sm text-gray-500 mt-0.5">
                  {stepLabels[step]}
                </p>
              </div>

            </div>

            <button
              onClick={() => setOpenModal(false)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center shrink-0"
            >
              <X size={20} />
            </button>

          </div>

          <div className="flex-1 overflow-y-auto flex flex-col">

            <div className="hidden sm:block px-8 pt-8">

              <div className="flex items-start justify-between">

                <div className="flex flex-col items-center w-32">
                  <div className={`w-3 h-3 rounded-full ${step >= 1 ? "bg-purple-600" : "bg-gray-300"}`} />
                  <p className={`mt-3 text-sm ${step >= 1 ? "text-purple-600 font-medium" : "text-gray-500"}`}>
                    Basic Details
                  </p>
                </div>

                <div className={`flex-1 h-[2px] mt-[6px] ${step >= 2 ? "bg-purple-300" : "bg-gray-300"}`} />

                <div className="flex flex-col items-center w-32">
                  <div className={`w-3 h-3 rounded-full ${step >= 2 ? "bg-purple-600" : "bg-gray-300"}`} />
                  <p className={`mt-3 text-sm ${step >= 2 ? "text-purple-600 font-medium" : "text-gray-500"}`}>
                    Assign Team
                  </p>
                </div>

                <div className={`flex-1 h-[2px] mt-[6px] ${step >= 3 ? "bg-purple-300" : "bg-gray-300"}`} />

                <div className="flex flex-col items-center w-32">
                  <div className={`w-3 h-3 rounded-full ${step >= 3 ? "bg-purple-600" : "bg-gray-300"}`} />
                  <p className={`mt-3 text-sm ${step >= 3 ? "text-purple-600 font-medium" : "text-gray-500"}`}>
                    Milestone
                  </p>
                </div>

              </div>

            </div>

            <div className="flex-1 flex flex-col">

              {step === 0 && (
                <BasicDetails
                  setStep={setStep}
                  projectData={projectData}
                  setProjectData={setProjectData}
                />
              )}

              {step === 1 && (
                <AssignTeam
                  setStep={setStep}
                  projectData={projectData}
                  setProjectData={setProjectData}
                />
              )}

              {step === 2 && (
                <Milestone
                  setStep={setStep}
                  setShowSuccess={setShowSuccess}
                  setOpenModal={setOpenModal}
                  projectData={projectData}
                  setProjectData={setProjectData}
                />
              )}

            </div>

          </div>

        </div>

      </div>

      <SuccessModal
        open={showSuccess}
        setOpen={setShowSuccess}
        setOpenModal={setOpenModal}
      />

    </>

  );

}

export default CreateProjectModal;
