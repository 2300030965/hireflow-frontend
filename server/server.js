const config = require('./config/env');
const { connectDB } = require('./config/db');
const app = require('./app');

const startServer = async () => {
  try {
    if (!config.jwtSecret) {
      throw new Error('JWT_SECRET is required in server/.env before starting the server.');
    }

    await connectDB(config.mongodbUri);
    console.log('Connected to MongoDB successfully.');

    const server = app.listen(config.port, () => {
      console.log(`HireFlow API server running on port ${config.port} (${config.nodeEnv})`);
    });

    process.on('unhandledRejection', (err) => {
      console.error('Unhandled Promise Rejection:', err.message);
      server.close(() => process.exit(1));
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();
