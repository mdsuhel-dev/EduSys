import dotenv from "dotenv";

dotenv.config();

const getEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

const getNumberEnv = (key: string): number => {
  const value = Number(getEnv(key));
  if (Number.isNaN(value)) {
    throw new Error(`Environment variable ${key} must be a valid number`);
  }
  return value;
};

const config = {
  // Server & CORS
  NODE_ENV: getEnv("NODE_ENV"),
  PORT: getNumberEnv("PORT"),
  CLIENT_URL: getEnv("CLIENT_URL"),

  // PostgreSQL Database
  DB_HOST: getEnv("DB_HOST"),
  DB_PORT: getNumberEnv("DB_PORT"),
  DB_NAME: getEnv("DB_NAME"),
  DB_USER: getEnv("DB_USER"),
  DB_PASSWORD: getEnv("DB_PASSWORD"),
  DATABASE_URL: getEnv("DATABASE_URL"),

  // Auth, Hashing & Cookies
  JWT_SECRET: getEnv("JWT_SECRET"),
  JWT_EXPIRES_IN: getEnv("JWT_EXPIRES_IN"),
  SALT_ROUNDS: getNumberEnv("SALT_ROUNDS"),

  COOKIE_SECRET: getEnv("COOKIE_SECRET"),
  COOKIE_NAME: getEnv("COOKIE_NAME"),

  // OTP variables
  TTL_MS: getEnv("TTL_MS"),
  MAX_ENTRIES: getEnv("MAX_ATTEMPTS"),
  MAX_ATTEMPTS: getEnv("MAX_ATTEMPTS"),
  HASH_ALGORITHM: getEnv("HASH_ALGORITHM"),
  LENGTH: 6,
  CACHE_MAX: 10000,
  MIN_VALUE: 100000,
  MAX_VALUE: 999999,


  // Email SMTP
  GMAIL_USER:getEnv('GMAIL_USER'),
  GMAIL_FROM:getEnv('GMAIL_FROM'),
  GMAIL_APP_PASSWORD:getEnv('GMAIL_APP_PASSWORD'),

  // Optional / Future Features
  // REGISTER: getEnv('REGISTER'),
  // DOMAIN: getEnv('DOMAIN'),
  // TABLE_NAME: getEnv('TABLE_NAME'),
  // DOMAIN_PARTS: getNumberEnv('DOMAIN_PARTS'),
  // clientId: getEnv('clientId'),
  // clientSecret: getEnv('clientSecret'),
  // refreshToken: getEnv('refreshToken'),
  // USER_EMAIL: getEnv('USER_EMAIL'),
} as const;

export default config;
