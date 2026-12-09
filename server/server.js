import mongoose from 'mongoose';
import { env } from './src/config/env.js';
import { connectDB } from './src/config/db.js';
import app from './src/app.js';
import { bootstrapProductionData } from './src/seed/bootstrap.js';

process.on('unhandledRejection', (err) => {
  console.error('Unhandled promise rejection:', err);
});

async function start() {
  try {
    await connectDB();
    await bootstrapProductionData();
    const server = app.listen(env.port, () => {
      console.log(`🚀 API running on http://localhost:${env.port} (${env.nodeEnv})`);
    });

    server.on('error', async (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${env.port} is already in use. Stop the existing server or set PORT to another available port.`);
      } else {
        console.error('❌ Failed to start server:', err);
      }

      try {
        await mongoose.connection.close();
      } catch (closeErr) {
        console.error('❌ Failed to close MongoDB connection:', closeErr.message);
      }
      process.exitCode = 1;
    });

    const shutdown = (signal) => {
      console.log(`${signal} received. Closing server...`);
      server.close(async () => {
        await mongoose.connection.close();
        process.exit(0);
      });
    };
    ['SIGINT', 'SIGTERM'].forEach((s) => process.on(s, () => shutdown(s)));
  } catch (err) {
    console.error('❌ Failed to start server:', err.message);
    process.exit(1);
  }
}

start();
