const app = require('./app');
const config = require('./src/config');
const { connectDB } = require('./src/config/db');

(async () => {
  try {
    const sequelize = connectDB();

    // Test connection
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Sync models
    await sequelize.sync({ alter: true }); 

    app.listen(config.PORT, () => {
      console.log(`Server started on port ${config.PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error.message);
    process.exit(1);
  }
})();
