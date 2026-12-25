require('dotenv').config();

const app = require('./app');
const db = require('./models');

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('PostgreSQL database connection established successfully.');

    const server = app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });

    const shutdown = async (signal) => {
      console.log(`${signal} received. Closing HTTP server and database pool...`);
      server.close(async () => {
        await db.sequelize.close();
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (error) {
    console.error('Unable to start server:', error.message);
    process.exit(1);
  }
};

startServer();
