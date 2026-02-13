import { projectStore } from '../store/projects.js';
import { validateCreateProject, validateStatusTransition } from '../validation/projects.js';

export async function createProject(req, res) {
  try {
    const validation = validateCreateProject(req.body);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }
    const project = await projectStore.create(validation.data);
    return res.status(201).json(project);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function listProjects(req, res) {
  try {
    const { status, search, sortBy = 'createdAt', order = 'desc' } = req.query;
    const projects = await projectStore.list({ status, search, sortBy, order });
    return res.json(projects);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getProjectById(req, res) {
  try {
    const project = await projectStore.getById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    return res.json(project);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateProjectStatus(req, res) {
  try {
    const validation = validateStatusTransition(req.params.id, req.body.status);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }
    const project = await projectStore.updateStatus(req.params.id, req.body.status);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    return res.json(project);
  } catch (err) {
    const isTransitionError = err.message && err.message.startsWith('Invalid transition');
    return res
      .status(isTransitionError ? 400 : 500)
      .json({ error: err.message });
  }
}

export async function deleteProject(req, res) {
  try {
    const deleted = await projectStore.softDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Project not found' });
    }
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
