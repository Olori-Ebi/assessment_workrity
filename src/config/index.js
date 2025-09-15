require('dotenv').config();

const config = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  POSTGRES_HOST: process.env.POSTGRES_HOST || 'localhost',
  POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD,
  POSTGRES_USER: process.env.POSTGRES_USER,
  POSTGRES_DB: process.env.POSTGRES_DB,
  POSTGRES_PORT: process.env.DB_PORT
};

if (!config.POSTGRES_PASSWORD || !config.POSTGRES_PASSWORD || !config.POSTGRES_USER) {
  throw new Error('Missing required environment variables');
}

module.exports = config;
