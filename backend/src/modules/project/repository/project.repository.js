import Project from "../model/project.model.js";

const POPULATE_FIELDS = [
  { path: "client", select: "name company email phone" },
  { path: "pointOfContact", select: "name email" },
  { path: "projectManager", select: "name email" },
  { path: "teamMembers", select: "name email" },
  { path: "milestones.sprints.assignedTeam", select: "name email" },
  { path: "milestones.sprints.tasks.assignedTo", select: "name email" },
];

const projectRepository = {
  create: (data) => Project.create(data),

  findById: (id) =>
    Project.findOne({
      _id: id,
      isDeleted: false,
    }).populate(POPULATE_FIELDS),

  // Raw (unpopulated) document, used when the caller needs to mutate
  // nested subdocuments (milestones/sprints/tasks) and call .save()
  findRawById: (id) =>
    Project.findOne({
      _id: id,
      isDeleted: false,
    }),

  countDocuments: () =>
    Project.countDocuments({
      isDeleted: false,
    }),

  countInExecution: () =>
    Project.countDocuments({
      isDeleted: false,
      progress: { $gt: 0, $lte: 99 },
    }),

  findAll: ({ stage, search, page = 1, limit = 20 } = {}) => {
    const filter = {
      isDeleted: false,
    };

    if (stage === "Execution") {
      filter.progress = { $gt: 0, $lte: 99 };
    } else if (stage && stage !== "All") {
      filter.stage = stage;
    }

    if (search) {
      filter.$or = [
        {
          projectName: {
            $regex: search,
            $options: "i",
          },
        },
        {
          projectCode: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const skip = (page - 1) * limit;

    return Promise.all([
      Project.find(filter)
        .populate(POPULATE_FIELDS)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Project.countDocuments(filter),
    ]);
  },

  findByMember: (
    userId,
    { stage, search, page = 1, limit = 20 } = {}
  ) => {

    const filter = {
      isDeleted: false,
      $and: [
        {
          $or: [
            { teamMembers: userId },
            { projectManager: userId },
            { pointOfContact: userId },
          ],
        },
      ],
    };

    if (stage === "Execution") {
      filter.$and.push({ progress: { $gt: 0, $lte: 99 } });
    } else if (stage && stage !== "All") {
      filter.$and.push({ stage });
    }

    if (search) {
      filter.$and.push({
        $or: [
          {
            projectName: {
              $regex: search,
              $options: "i",
            },
          },
          {
            projectCode: {
              $regex: search,
              $options: "i",
            },
          },
        ],
      });
    }

    const skip = (page - 1) * limit;

    return Promise.all([
      Project.find(filter)
        .populate(POPULATE_FIELDS)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Project.countDocuments(filter),
    ]);
  },

  updateById: (id, data) =>
    Project.findOneAndUpdate(
      {
        _id: id,
        isDeleted: false,
      },
      data,
      {
        new: true,
        runValidators: true,
      }
    ).populate(POPULATE_FIELDS),

  // Soft Delete
  deleteById: (id) =>
    Project.findByIdAndUpdate(
      id,
      {
        isDeleted: true,
      },
      {
        new: true,
      }
    ),

  countByStage: async () => {
    const results = await Project.aggregate([
      {
        $match: {
          isDeleted: false,
        },
      },
      {
        $group: {
          _id: "$stage",
          count: {
            $sum: 1,
          },
        },
      },
    ]);

    return results.reduce((acc, r) => {
      acc[r._id] = r.count;
      return acc;
    }, {});
  },
};

export default projectRepository;
