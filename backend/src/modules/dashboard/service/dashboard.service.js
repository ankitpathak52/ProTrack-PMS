import projectRepository from "../../project/repository/project.repository.js";
import userRepository from "../../user/repository/user.repository.js";
import { PROJECT_STAGES } from "../../../constants/project.js";

const dashboardService = {

  async getAdminSummary() {

    const [totalProjects, stageCounts, totalEmployees, inExecution] = await Promise.all([
      projectRepository.countDocuments(),
      projectRepository.countByStage(),
      userRepository.countByRole("EMPLOYEE"),
      projectRepository.countInExecution(),
    ]);

    return {
      totalProjects,
      totalEmployees,
      byStage: {
        [PROJECT_STAGES.PLANNING]:
          stageCounts[PROJECT_STAGES.PLANNING] || 0,

        [PROJECT_STAGES.EXECUTION]:
          inExecution,

        [PROJECT_STAGES.ON_HOLD]:
          stageCounts[PROJECT_STAGES.ON_HOLD] || 0,

        [PROJECT_STAGES.COMPLETED]:
          stageCounts[PROJECT_STAGES.COMPLETED] || 0,
      },
    };

  },

  async getEmployeeSummary(userId) {

    const [projects, total] = await projectRepository.findByMember(userId, {
      page: 1,
      limit: 1000,
    });

    const byStage = projects.reduce((acc, project) => {
      const isExecution = project.progress > 0 && project.progress <= 99;
      const stage = isExecution ? PROJECT_STAGES.EXECUTION : project.stage;
      acc[stage] = (acc[stage] || 0) + 1;
      return acc;
    }, {});

    return {
      totalProjects: total,
      byStage: {
        [PROJECT_STAGES.PLANNING]:
          byStage[PROJECT_STAGES.PLANNING] || 0,

        [PROJECT_STAGES.EXECUTION]:
          byStage[PROJECT_STAGES.EXECUTION] || 0,

        [PROJECT_STAGES.ON_HOLD]:
          byStage[PROJECT_STAGES.ON_HOLD] || 0,

        [PROJECT_STAGES.COMPLETED]:
          byStage[PROJECT_STAGES.COMPLETED] || 0,
      },
    };

  },

};

export default dashboardService;
