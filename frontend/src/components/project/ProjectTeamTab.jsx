import { useState } from "react";
import { Users } from "lucide-react";
import AssignTeamModal from "../modal/AssignTeamModal";

function initials(name = "") {
  return name.split(" ").map((p) => p.charAt(0)).join("").slice(0, 2).toUpperCase();
}

function MemberRow({ member, role }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-sm font-semibold text-purple-700">
          {initials(member.name)}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-800">{member.name}</p>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>
      <p className="text-xs text-gray-400">{member.email}</p>
    </div>
  );
}

function ProjectTeamTab({ project, isAdmin = false }) {
  const [assignTeamOpen, setAssignTeamOpen] = useState(false);

  const hasLeadership = project.projectManager;

  return (
    <div>
      <div className="border border-[#E5E7EB] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Point of Contact (POC)</h3>

          {isAdmin && (
            <button
              onClick={() => setAssignTeamOpen(true)}
              className="text-sm text-purple-600 hover:text-purple-700 font-medium cursor-pointer"
            >
              Edit Team
            </button>
          )}
        </div>

        {project.pointOfContact ? (
          <MemberRow member={project.pointOfContact} role="Point of Contact" />
        ) : (
          <p className="text-sm text-gray-400 mt-4">No point of contact assigned.</p>
        )}
      </div>

      {!hasLeadership ? (
        <div className="border border-[#E5E7EB] rounded-xl p-10 mt-6 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-full bg-purple-50 flex items-center justify-center mb-4">
            <Users size={24} className="text-purple-600" />
          </div>
          <h3 className="font-semibold text-lg">Project leadership required</h3>
          <p className="text-sm text-gray-500 mt-2 max-w-md">
            {isAdmin
              ? "This project does not currently have a Project Manager. Assign a project owner to establish accountability and continue with team setup."
              : "A Project Manager has not been assigned to this project yet."}
          </p>

          {isAdmin && (
            <button
              onClick={() => setAssignTeamOpen(true)}
              className="mt-6 px-5 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 cursor-pointer"
            >
              Assign Project Manager
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="border border-[#E5E7EB] rounded-xl p-5 mt-6">
            <h3 className="font-semibold">Project Manager</h3>
            <MemberRow member={project.projectManager} role="Project Manager" />
          </div>

          <div className="border border-[#E5E7EB] rounded-xl p-5 mt-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Team Members</h3>
              <span className="text-xs text-gray-400">
                {project.teamMembers?.length || 0} members
              </span>
            </div>

            {project.teamMembers?.length > 0 ? (
              project.teamMembers.map((member) => (
                <MemberRow key={member._id} member={member} role="Team Member" />
              ))
            ) : (
              <p className="text-sm text-gray-400 mt-4">No team members assigned yet.</p>
            )}
          </div>
        </>
      )}

      {isAdmin && assignTeamOpen && (
        <AssignTeamModal open={assignTeamOpen} setOpen={setAssignTeamOpen} project={project} />
      )}
    </div>
  );
}

export default ProjectTeamTab;
