import "dotenv/config";
const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: parseInt(process.env.PORT || "5000", 10),

  MONGODB_URI: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/protrack",

  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || "dev_access_secret",
  JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || "dev_refresh_secret",
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "7d",

  COOKIE_DOMAIN: process.env.COOKIE_DOMAIN || "localhost",
  COOKIE_SECURE: process.env.COOKIE_SECURE === "true",

  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || "http://localhost:5173",

  ADMIN_NAME: process.env.ADMIN_NAME || "System Admin",
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || "admin@company.com",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "Admin@123",
};

export default env;
