import { taskStore } from '../store/taskStore.js';
import { AppError } from '../utils/AppError.js';
import { validateTaskPayload } from '../utils/validateTask.js';

const VALID_STATUS_FILTERS = new Set(['pending', 'completed']);
const VALID_SORT_FIELDS = new Set(['createdAt', 'title']);
const VALID_SORT_ORDERS = new Set(['asc', 'desc']);

export function getTasks(req, res, next) {
  try {
    const {
      page = '1',
      limit = '10',
      status,
      sortBy = 'createdAt',
      order = 'desc',
    } = req.query;

    const pageNum = Number(page);
    const limitNum = Number(limit);

    if (!Number.isInteger(pageNum) || pageNum < 1) {
      throw new AppError(400, 'page must be a positive integer');
    }

    if (!Number.isInteger(limitNum) || limitNum < 1 || limitNum > 100) {
      throw new AppError(400, 'limit must be an integer between 1 and 100');
    }

    if (status !== undefined && !VALID_STATUS_FILTERS.has(status)) {
      throw new AppError(400, 'status filter must be "pending" or "completed"');
    }

    if (!VALID_SORT_FIELDS.has(sortBy)) {
      throw new AppError(400, 'sortBy must be "createdAt" or "title"');
    }

    if (!VALID_SORT_ORDERS.has(order)) {
      throw new AppError(400, 'order must be "asc" or "desc"');
    }

    let result = taskStore.getAll();

    if (status) {
      result = result.filter((task) => task.status === status);
    }

    result.sort((a, b) => {
      const comparison = sortBy === 'title'
        ? a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })
        : a.createdAt.localeCompare(b.createdAt);
      return order === 'asc' ? comparison : -comparison;
    });

    const total = result.length;
    const totalPages = Math.max(1, Math.ceil(total / limitNum));
    const offset = (pageNum - 1) * limitNum;
    const data = result.slice(offset, offset + limitNum);

    res.status(200).json({
      data,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages,
      },
    });
  } catch (err) {
    next(err);
  }
}

export function getTaskById(req, res, next) {
  const task = taskStore.getById(req.params.id);
  if (!task) {
    return next(new AppError(404, `Task with id "${req.params.id}" not found`));
  }
  return res.status(200).json({ data: task });
}

export function createTask(req, res, next) {
  try {
    const validated = validateTaskPayload(req.body, { isUpdate: false });
    const created = taskStore.create(validated);
    return res.status(201).json({ data: created });
  } catch (err) {
    return next(err);
  }
}

export function updateTask(req, res, next) {
  try {
    const existing = taskStore.getById(req.params.id);
    if (!existing) {
      throw new AppError(404, `Task with id "${req.params.id}" not found`);
    }

    const validated = validateTaskPayload(req.body, { isUpdate: true });
    const updated = taskStore.update(req.params.id, validated);
    return res.status(200).json({ data: updated });
  } catch (err) {
    return next(err);
  }
}

export function deleteTask(req, res, next) {
  const deleted = taskStore.delete(req.params.id);
  if (!deleted) {
    return next(new AppError(404, `Task with id "${req.params.id}" not found`));
  }
  return res.status(200).json({
    message: 'Task deleted successfully',
    data: deleted,
  });
}
