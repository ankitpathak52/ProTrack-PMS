import ApiError from "../../../utils/ApiError.js";
import clientRepository from "../repository/client.repository.js";

const clientService = {
  async createClient(payload, createdBy) {
    return clientRepository.create({
      ...payload,
      createdBy,
    });
  },

  async listClients() {
    return clientRepository.findAll();
  },

  async getClientById(id) {
    const client = await clientRepository.findById(id);

    if (!client) {
      throw ApiError.notFound("Client not found");
    }

    return client;
  },
};

export default clientService;
