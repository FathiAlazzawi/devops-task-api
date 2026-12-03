const { test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const { createApp } = require('../src/app');
const { loadConfig } = require('../src/config');

let app;

beforeEach(() => {
  // Fresh app (and empty store) for every test
  app = createApp(loadConfig({ APP_ENV: 'test' }));
});

test('GET / returns service info', async () => {
  const res = await request(app).get('/');
  assert.equal(res.status, 200);
  assert.equal(res.body.service, 'devops-task-api');
});

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { status: 'ok' });
});

test('GET /api/tasks is initially empty', async () => {
  const res = await request(app).get('/api/tasks');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, []);
});

test('POST /api/tasks creates a task', async () => {
  const res = await request(app).post('/api/tasks').send({ title: 'Learn Docker' });
  assert.equal(res.status, 201);
  assert.equal(res.body.id, 1);
  assert.equal(res.body.title, 'Learn Docker');
  assert.equal(res.body.done, false);
});

test('POST /api/tasks without title returns 400', async () => {
  const res = await request(app).post('/api/tasks').send({});
  assert.equal(res.status, 400);
});

test('POST /api/tasks with invalid JSON returns 400', async () => {
  const res = await request(app)
    .post('/api/tasks')
    .set('Content-Type', 'application/json')
    .send('not json');
  assert.equal(res.status, 400);
});

test('GET /api/tasks/:id returns an existing task', async () => {
  await request(app).post('/api/tasks').send({ title: 'Write tests' });
  const res = await request(app).get('/api/tasks/1');
  assert.equal(res.status, 200);
  assert.equal(res.body.title, 'Write tests');
});

test('GET /api/tasks/:id returns 404 for a missing task', async () => {
  const res = await request(app).get('/api/tasks/999');
  assert.equal(res.status, 404);
});

test('DELETE /api/tasks/:id deletes a task', async () => {
  await request(app).post('/api/tasks').send({ title: 'Temp' });
  const del = await request(app).delete('/api/tasks/1');
  assert.equal(del.status, 204);
  const res = await request(app).get('/api/tasks/1');
  assert.equal(res.status, 404);
});

test('DELETE /api/tasks/:id returns 404 for a missing task', async () => {
  const res = await request(app).delete('/api/tasks/42');
  assert.equal(res.status, 404);
});

test('GET /ready returns ready', async () => {
  const res = await request(app).get('/ready');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { status: 'ready' });
});