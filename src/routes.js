const express = require('express');

function createRoutes(config, store) {
  const router = express.Router();

  router.get('/', (_req, res) => {
    res.json({
      service: 'devops-task-api',
      version: config.appVersion,
      environment: config.appEnv,
    });
  });

  router.get('/health', (_req, res) => {
    res.json({ status: 'broken' });
  });

  router.get('/ready', (_req, res) => {
    res.json({ status: 'ready' });
  });

  router.get('/api/tasks', (_req, res) => {
    res.json(store.all());
  });

  router.post('/api/tasks', (req, res) => {
    const body = req.body ?? {};
    const { title } = body;

    if (typeof title !== 'string' || title.trim() === '') {
      return res
        .status(400)
        .json({ error: "'title' is required and must be a non-empty string" });
    }

    const task = store.add(title.trim());
    console.log(`Created task id=${task.id}`);
    return res.status(201).json(task);
  });

  router.get('/api/tasks/:id', (req, res) => {
    const task = store.get(Number(req.params.id));
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    return res.json(task);
  });

  router.delete('/api/tasks/:id', (req, res) => {
    if (!store.delete(Number(req.params.id))) {
      return res.status(404).json({ error: 'Task not found' });
    }
    return res.status(204).send();
  });

  return router;
}

module.exports = { createRoutes };