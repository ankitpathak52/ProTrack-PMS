import { CheckCircle2 } from "lucide-react";

function SuccessModal({

  open,
  setOpen,
  setOpenModal,

}) {

  if (!open) return null;

  const handleClose = () => {

    setOpen(false);

    setOpenModal(false);

  };

  return (

    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="w-full max-w-[500px] bg-white rounded-2xl shadow-2xl p-6 sm:p-8">

        {/* Success Icon */}

        <div className="flex justify-center">

          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-100 flex items-center justify-center">

            <CheckCircle2
              size={40}
              className="text-green-600 sm:w-11 sm:h-11"
            />

          </div>

        </div>

        {/* Heading */}

        <h2 className="text-xl sm:text-2xl font-semibold text-center mt-6">

          Project Created Successfully!

        </h2>

        {/* Description */}

        <p className="mt-4 text-sm sm:text-base text-center text-gray-500 leading-7">

          The project has been created and assigned to the selected
          Project Manager and Point of Contact. Team setup and sprint
          planning can begin once the project structure is finalized.

        </p>

        {/* Footer Buttons */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

          <button
            type="button"
            onClick={handleClose}
            className="
              order-1 sm:order-2
              h-12
              rounded-xl
              bg-purple-600
              text-white
              font-medium
              hover:bg-purple-700
              transition
            "
          >

            View Project

          </button>

          <button
            type="button"
            onClick={handleClose}
            className="
              order-2 sm:order-1
              h-12
              rounded-xl
              border
              border-gray-300
              bg-white
              text-gray-700
              font-medium
              hover:bg-gray-100
              transition
            "
          >

            Done

          </button>

        </div>

      </div>

    </div>

  );

}

export default SuccessModal;