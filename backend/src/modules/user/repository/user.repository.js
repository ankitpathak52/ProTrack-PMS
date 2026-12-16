import User from "../model/user.model.js";

const userRepository = {
  findById: (id) => User.findById(id),

  findByIdWithPassword: (id) =>
    User.findById(id).select("+password"),

  findByEmail: (email) =>
    User.findOne({ email: email.toLowerCase() }),

  findByEmailWithPassword: (email) =>
    User.findOne({ email: email.toLowerCase() }).select("+password"),

  create: (data) => User.create(data),

  countByRole: (role) => User.countDocuments({ role }),

  findAllEmployees: ({ search, page = 1, limit = 20 } = {}) => {
    const filter = { role: "EMPLOYEE" };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { department: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (page - 1) * limit;

    return Promise.all([
      User.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(filter),
    ]);
  },

  updateById: (id, data) =>
    User.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }),

  deleteById: (id) => User.findByIdAndDelete(id),

  setActive: (id, isActive) =>
    User.findByIdAndUpdate(id, { isActive }, { new: true }),


  updateRefreshToken: (userId, refreshToken) =>
    User.findByIdAndUpdate(
      userId,
      { refreshToken },
      { new: true }
    ),

  findByIdWithRefreshToken: (id) =>
    User.findById(id).select("+refreshToken"),
};

export default userRepository;
