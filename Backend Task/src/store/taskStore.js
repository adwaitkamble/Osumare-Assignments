const tasks = new Map();
let nextId = 1;

function seedTasks() {
  const samples = [
    {
      title: 'Audit Real Estate Landing Page',
      description: 'Review responsive breakpoints and WCAG AA contrast across all sections.',
      status: 'completed',
      priority: 'high',
      offsetMs: -3600_000 * 4,
    },
    {
      title: 'Build Tasks REST API',
      description: 'Implement Express CRUD endpoints with in-memory Map storage.',
      status: 'pending',
      priority: 'high',
      offsetMs: -3600_000 * 3,
    },
    {
      title: 'Add JWT Route Protection',
      description: 'Secure POST, PUT, and DELETE task endpoints with bearer tokens.',
      status: 'pending',
      priority: 'medium',
      offsetMs: -3600_000 * 2,
    },
    {
      title: 'Write API Documentation',
      description: 'Document endpoints, query parameters, and curl examples in README.md.',
      status: 'completed',
      priority: 'low',
      offsetMs: -3600_000,
    },
  ];

  const now = Date.now();
  for (const item of samples) {
    const id = String(nextId++);
    const createdAt = new Date(now + item.offsetMs).toISOString();
    tasks.set(id, {
      id,
      title: item.title,
      description: item.description,
      status: item.status,
      priority: item.priority,
      createdAt,
      updatedAt: createdAt,
    });
  }
}

seedTasks();

export const taskStore = {
  getAll() {
    return Array.from(tasks.values());
  },

  getById(id) {
    return tasks.get(id) ?? null;
  },

  create({ title, description, status = 'pending', priority = 'medium' }) {
    const id = String(nextId++);
    const now = new Date().toISOString();
    const task = {
      id,
      title,
      description,
      status,
      priority,
      createdAt: now,
      updatedAt: now,
    };
    tasks.set(id, task);
    return task;
  },

  update(id, updates) {
    const existing = tasks.get(id);
    if (!existing) return null;

    const updated = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    tasks.set(id, updated);
    return updated;
  },

  delete(id) {
    const existing = tasks.get(id);
    if (!existing) return null;
    tasks.delete(id);
    return existing;
  },
};
