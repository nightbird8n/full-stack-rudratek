const VALID_STATUSES = ['active', 'on_hold', 'completed'];

const TRANSITIONS = {
  active: ['on_hold', 'completed'],
  on_hold: ['active', 'completed'],
  completed: [],
};

export function validateCreateProject(body) {
  const { name, clientName, status, startDate, endDate } = body ?? {};
  if (!name || typeof name !== 'string' || !name.trim()) {
    return { valid: false, error: 'name is required' };
  }
  if (!clientName || typeof clientName !== 'string' || !clientName.trim()) {
    return { valid: false, error: 'clientName is required' };
  }
  const statusVal = status ?? 'active';
  if (!VALID_STATUSES.includes(statusVal)) {
    return { valid: false, error: `status must be one of: ${VALID_STATUSES.join(', ')}` };
  }
  const start = startDate ? new Date(startDate) : new Date();
  if (Number.isNaN(start.getTime())) {
    return { valid: false, error: 'startDate must be a valid date' };
  }
  let end = null;
  if (endDate != null && endDate !== '') {
    end = new Date(endDate);
    if (Number.isNaN(end.getTime())) {
      return { valid: false, error: 'endDate must be a valid date' };
    }
    if (end < start) {
      return { valid: false, error: 'endDate must be >= startDate' };
    }
  }
  return {
    valid: true,
    data: {
      name: name.trim(),
      clientName: clientName.trim(),
      status: statusVal,
      startDate: start.toISOString(),
      endDate: end ? end.toISOString() : null,
    },
  };
}

export function validateStatusTransition(id, newStatus) {
  if (!id) {
    return { valid: false, error: 'Project id is required' };
  }
  if (!newStatus || !VALID_STATUSES.includes(newStatus)) {
    return { valid: false, error: `status must be one of: ${VALID_STATUSES.join(', ')}` };
  }
  return { valid: true, newStatus };
}

export function getValidTransitions(currentStatus) {
  return TRANSITIONS[currentStatus] ?? [];
}

export function canTransition(fromStatus, toStatus) {
  return (TRANSITIONS[fromStatus] ?? []).includes(toStatus);
}
