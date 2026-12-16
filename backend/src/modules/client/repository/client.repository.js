import Client from "../model/client.model.js";

const clientRepository = {
  create: (data) => Client.create(data),

  findAll: () =>
    Client.find({
      isDeleted: false,
    }).sort({ name: 1 }),

  findById: (id) =>
    Client.findOne({
      _id: id,
      isDeleted: false,
    }),
};

export default clientRepository;
