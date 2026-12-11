import { AppError } from './AppError.js';

const VALID_STATUSES = new Set(['pending', 'completed']);
const VALID_PRIORITIES = new Set(['low', 'medium', 'high']);

export function validateTaskPayload(body, { isUpdate = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new AppError(400, 'Request body must be a JSON object');
  }

  const errors = [];
  const { title, description, status, priority } = body;

  if (typeof title !== 'string' || title.trim().length === 0) {
    errors.push('title is required and must be a non-empty string');
  }

  if (typeof description !== 'string' || description.trim().length === 0) {
    errors.push('description is required and must be a non-empty string');
  }

  if (status !== undefined) {
    if (typeof status !== 'string' || !VALID_STATUSES.has(status)) {
      errors.push('status must be either "pending" or "completed"');
    }
  }

  if (priority !== undefined) {
    if (typeof priority !== 'string' || !VALID_PRIORITIES.has(priority)) {
      errors.push('priority must be "low", "medium", or "high"');
    }
  }

  if (errors.length > 0) {
    throw new AppError(400, 'Validation failed', errors);
  }

  const normalized = {
    title: title.trim(),
    description: description.trim(),
  };

  if (status !== undefined) {
    normalized.status = status;
  } else if (!isUpdate) {
    normalized.status = 'pending';
  }

  if (priority !== undefined) {
    normalized.priority = priority;
  } else if (!isUpdate) {
    normalized.priority = 'medium';
  }

  return normalized;
}
