const { createApp } = require('./app');
const { loadConfig } = require('./config');

const config = loadConfig();
const app = createApp(config);

const server = app.listen(config.port, () => {
  console.log(
    `devops-task-api v${config.appVersion} (${config.appEnv}) listening on port ${config.port}`,
  );
});

// Graceful shutdown: Docker and Kubernetes send SIGTERM before killing a container.
function shutdown(signal) {
  console.log(`${signal} received, shutting down gracefully`);
  server.close(() => {
    console.log('All connections closed');
    process.exit(0);
  });
  // Safety net: force exit if connections hang
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));