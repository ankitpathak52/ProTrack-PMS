import asyncHandler from "../../../utils/asyncHandler.js";
import ApiResponse from "../../../utils/ApiResponse.js";
import authService from "../service/auth.service.js";
import userRepository from "../../user/repository/user.repository.js";
import { setAuthCookies, clearAuthCookies } from "../../../utils/token.js";

const authController = {
  login: asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const { user, accessToken, refreshToken } = await authService.login({
      email,
      password,
    });

    setAuthCookies(res, { accessToken, refreshToken });

    return new ApiResponse(200, "Login successful", { user }).send(res);
  }),

  logout: asyncHandler(async (req, res) => {
   
    await userRepository.updateRefreshToken(req.user.id, null);

    clearAuthCookies(res);

    return new ApiResponse(200, "Logged out successfully").send(res);
  }),

  getCurrentUser: asyncHandler(async (req, res) => {
    const user = await authService.getCurrentUser(req.user.id);

    return new ApiResponse(200, "Current user fetched", { user }).send(res);
  }),

  changePassword: asyncHandler(async (req, res) => {
    const result = await authService.changePassword(req.user.id, req.body);

    return new ApiResponse(200, result.message).send(res);
  }),

  refreshToken: asyncHandler(async (req, res) => {
    const token = req.cookies.refreshToken;

    const tokens = await authService.refreshToken(token);

    setAuthCookies(res, tokens);

    return new ApiResponse(200, "Token Refreshed").send(res);
  }),
};

export default authController;
