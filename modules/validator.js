export const CATEGORIES = ['electronics', 'accessories', 'documents', 'clothes', 'bags', 'keys', 'other'];

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateItem(data) {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return { errors: ['Request body must be a JSON object'], item: null };
  }

  const { title, category, foundAt, dateFound, claimed = false } = data;
  const errors = [];

  if (typeof title !== 'string' || title.trim().length < 2) {
    errors.push('title is required and must be at least 2 characters');
  }

  if (typeof category !== 'string' || !CATEGORIES.includes(category.trim().toLowerCase())) {
    errors.push(`category is required and must be one of: ${CATEGORIES.join(', ')}`);
  }

  if (typeof foundAt !== 'string' || foundAt.trim() === '') {
    errors.push('foundAt is required and must be a non-empty string');
  }

  if (!isValidDate(dateFound)) {
    errors.push('dateFound is required and must be a valid date in format YYYY-MM-DD');
  } else if (new Date(dateFound) > new Date()) {
    errors.push('dateFound cannot be in the future');
  }

  if (typeof claimed !== 'boolean') {
    errors.push('claimed must be true or false');
  }

  if (errors.length > 0) {
    return { errors, item: null };
  }

  return {
    errors,
    item: {
      title: title.trim(),
      category: category.trim().toLowerCase(),
      foundAt: foundAt.trim(),
      dateFound,
      claimed,
    },
  };
}