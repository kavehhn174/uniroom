const dotenv = require('dotenv');

dotenv.config();

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: toNumber(process.env.PORT, 5000),
  apiPrefix: process.env.API_PREFIX || '/api/v1',
  defaultLanguage: process.env.DEFAULT_LANGUAGE || 'english',
  mongoUri: process.env.MONGO_URI || 'mongodb://mongo:27017/uniroom',
  postgres: {
    host: process.env.POSTGRES_HOST || 'postgres',
    port: toNumber(process.env.POSTGRES_PORT, 5432),
    database: process.env.POSTGRES_DB || 'uniroom',
    user: process.env.POSTGRES_USER || 'postgres',
    password: process.env.POSTGRES_PASSWORD || 'postgres'
  },
  redis: {
    host: process.env.REDIS_HOST || 'redis',
    port: toNumber(process.env.REDIS_PORT, 6379)
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || 'change_me_access',
    accessExpiry: process.env.JWT_ACCESS_EXPIRY || '15m',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'change_me_refresh',
    refreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d'
  },
  email: {
    host: process.env.MAIL_HOST || 'smtp.mailtrap.io',
    port: toNumber(process.env.MAIL_PORT, 587),
    user: process.env.MAIL_USER || '',
    pass: process.env.MAIL_PASS || '',
    from: process.env.MAIL_FROM || 'noreply@uniroom.it'
  },
  uploads: {
    maxFileSizeMb: toNumber(process.env.MAX_FILE_SIZE_MB, 5),
    allowedImageTypes: (process.env.ALLOWED_IMAGE_TYPES || 'image/jpeg,image/png,image/webp')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean)
  }
};
