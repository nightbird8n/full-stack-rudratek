import { randomUUID } from 'crypto';
import { canTransition } from '../validation/projects.js';

const projects = new Map();
const deletedIds = new Set();

function toResponse(p) {
  if (!p || p.deletedAt) return null;
  return {
    id: p.id,
    name: p.name,
    clientName: p.clientName,
    status: p.status,
    startDate: p.startDate,
    endDate: p.endDate,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
  };
}

export const projectStore = {
  async create(data) {
    const now = new Date().toISOString();
    const project = {
      id: randomUUID(),
      ...data,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    };
    projects.set(project.id, project);
    return toResponse(project);
  },

  async list({ status, search, sortBy, order }) {
    let list = [...projects.values()].filter((p) => !p.deletedAt);
    if (status) {
      list = list.filter((p) => p.status === status);
    }
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) || p.clientName.toLowerCase().includes(q)
      );
    }
    const key = sortBy === 'startDate' ? 'startDate' : 'createdAt';
    list.sort((a, b) => {
      const aVal = a[key] || '';
      const bVal = b[key] || '';
      const cmp = aVal.localeCompare(bVal);
      return order === 'asc' ? cmp : -cmp;
    });
    return list.map(toResponse);
  },

  async getById(id) {
    const p = projects.get(id);
    return toResponse(p);
  },

  async updateStatus(id, newStatus) {
    const p = projects.get(id);
    if (!p || p.deletedAt) return null;
    if (!canTransition(p.status, newStatus)) {
      throw new Error(
        `Invalid transition: ${p.status} → ${newStatus}. Completed projects cannot change status.`
      );
    }
    p.status = newStatus;
    p.updatedAt = new Date().toISOString();
    return toResponse(p);
  },

  async softDelete(id) {
    const p = projects.get(id);
    if (!p || p.deletedAt) return null;
    p.deletedAt = new Date().toISOString();
    deletedIds.add(id);
    return true;
  },
};
