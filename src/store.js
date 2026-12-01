class TaskStore {
  constructor() {
    this.tasks = new Map();
    this.nextId = 1;
  }

  all() {
    return [...this.tasks.values()];
  }

  get(id) {
    return this.tasks.get(id);
  }

  add(title) {
    const task = { id: this.nextId, title, done: false };
    this.tasks.set(task.id, task);
    this.nextId += 1;
    return task;
  }

  delete(id) {
    return this.tasks.delete(id);
  }
}

module.exports = { TaskStore };