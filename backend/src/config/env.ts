import dotenv from 'dotenv';
dotenv.config();

export const env = {
  PORT: process.env.PORT || 3000,
  DATABASE_URL: process.env.DATABASE_URL!,
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET || 'dev-secret-change-in-production',
  OAUTH_42_CLIENT_ID: process.env.OAUTH_42_CLIENT_ID!,
  OAUTH_42_CLIENT_SECRET: process.env.OAUTH_42_CLIENT_SECRET!,
  OAUTH_42_REDIRECT_URI: process.env.OAUTH_42_REDIRECT_URI!,
};

