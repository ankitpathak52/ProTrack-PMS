import env from "../config/env.js";
import { ROLES } from "../constants/roles.js";
import userRepository from "../modules/user/repository/user.repository.js";
async function seedAdmin() {
  const existingAdminCount = await userRepository.countByRole(ROLES.ADMIN);

  if (existingAdminCount > 0) {
    console.log("Default Admin exists");
    return;
  }

  await userRepository.create({
    name: env.ADMIN_NAME,
    email: env.ADMIN_EMAIL,
    password: env.ADMIN_PASSWORD,
    role: ROLES.ADMIN,
    designation: "Administrator",
  });

  console.log(`Default admin created -> ${env.ADMIN_EMAIL}`);
}

export default seedAdmin;
