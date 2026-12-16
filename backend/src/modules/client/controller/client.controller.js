import asyncHandler from "../../../utils/asyncHandler.js";
import ApiResponse from "../../../utils/ApiResponse.js";
import clientService from "../service/client.service.js";

const clientController = {
  create: asyncHandler(async (req, res) => {
    const client = await clientService.createClient(req.body, req.user.id);

    return new ApiResponse(201, "Client created successfully", {
      client,
    }).send(res);
  }),

  list: asyncHandler(async (req, res) => {
    const clients = await clientService.listClients();

    return new ApiResponse(200, "Clients fetched successfully", {
      clients,
    }).send(res);
  }),

  getById: asyncHandler(async (req, res) => {
    const client = await clientService.getClientById(req.params.id);

    return new ApiResponse(200, "Client fetched successfully", {
      client,
    }).send(res);
  }),
};

export default clientController;
