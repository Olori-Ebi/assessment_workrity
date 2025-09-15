const { Sequelize } = require('sequelize');
const config = require('.');

let sequelize;

function connectDB() {
  if (!sequelize) {
    sequelize = new Sequelize(
      config.POSTGRES_DB,
      config.POSTGRES_USER,
      config.POSTGRES_PASSWORD,
      {
        host: config.POSTGRES_HOST,
        port: config.POSTGRES_PORT,
        dialect: 'postgres',
        logging: false,
        pool: {
          max: 10,
          min: 0,
          acquire: 30000,
          idle: 10000,
        },
      }
    );
  }
  return sequelize;
}

async function testConnection() {
  try {
    await connectDB().authenticate();
    console.log('Database connection established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error.message);
    process.exit(1);
  }
}

module.exports = {
  connectDB,
  testConnection,
};
