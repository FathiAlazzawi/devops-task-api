const express = require('express');
const { loadConfig } = require('./config');
const { TaskStore } = require('./store');
const { createRoutes } = require('./routes');

function createApp(config = loadConfig()) {
  const app = express();

  app.disable('x-powered-by'); // small hardening step: don't advertise the framework
  app.use(express.json());

  // Request logging to stdout (silenced in tests)
  if (config.appEnv !== 'test') {
    app.use((req, res, next) => {
      res.on('finish', () => {
        console.log(
          `${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode}`,
        );
      });
      next();
    });
  }

  app.use(createRoutes(config, new TaskStore()));

  // 404 for unknown routes
  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  // Central error handler (must have 4 arguments)
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
    if (config.appEnv !== 'test') {
      console.error(err);
    }
    return res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

module.exports = { createApp };