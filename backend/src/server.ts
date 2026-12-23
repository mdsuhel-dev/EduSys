import app from './app.js'
import config from './config/config.js';


// app.listen(config.PORT, () => {
//   console.log(`Server running in ${config.NODE_ENV} mode on port ${config.PORT}`);
// });

const server = app.listen(config.PORT, () => {
  console.log(`Server running in ${config.NODE_ENV} mode on port ${config.PORT}`);
});

const shutdown = async () => {
  console.log("\nShutting down server...");
  
  // 1. Stop accepting new HTTP connections
  server.close(() => {
    console.log("HTTP server closed.");
  });

  // 2. Close your database pool if applicable (e.g., Kysely)
  // await db.destroy();

  // 3. Force exit cleanly so the terminal doesn't hang
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);