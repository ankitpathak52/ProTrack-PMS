import mongoose from "mongoose";
import { PROJECT_STAGES, PROJECT_STATUSES } from "../../../constants/project.js";

const taskSchema = new mongoose.Schema(
  {
    taskCode: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["To Do", "In Progress", "Approval Pending", "Done"],
      default: "To Do",
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    startDate: {
      type: Date,
    },
    dueDate: {
      type: Date,
    },
    assignedTo: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

const sprintSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
    },
    requirement: {
      type: String,
      default: "",
      trim: true,
    },
    assignedTeam: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    tasks: [taskSchema],
  },
  { timestamps: true }
);

const milestoneSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Done"],
      default: "Pending",
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    sprints: [sprintSchema],
  },
  { timestamps: true }
);

const projectSchema = new mongoose.Schema(
  {
    projectCode: {
      type: String,
      required: true,
      unique: true,
    },

    projectName: {
      type: String,
      required: [true, "Project name is required"],
      trim: true,
    },

    industry: {
      type: String,
      default: "",
      trim: true,
    },

    service: {
      type: String,
      default: "",
      trim: true,
    },

    projectType: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    startDate: {
      type: Date,
    },

    endDate: {
      type: Date,
    },

    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      default: null,
    },

    pointOfContact: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    projectManager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    teamMembers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    stage: {
      type: String,
      enum: Object.values(PROJECT_STAGES),
      default: PROJECT_STAGES.PLANNING,
    },

    status: {
      type: String,
      enum: Object.values(PROJECT_STATUSES),
      default: PROJECT_STATUSES.NONE,
    },

    priority: {
      type: String,
      default: "",
    },

    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },

    // Soft Delete
    isDeleted: {
      type: Boolean,
      default: false,
    },

    milestones: [milestoneSchema],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

projectSchema.index({
  projectName: "text",
  description: "text",
});

export default mongoose.model("Project", projectSchema);