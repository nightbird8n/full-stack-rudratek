import { Router } from 'express';
import {
  createProject,
  listProjects,
  getProjectById,
  updateProjectStatus,
  deleteProject,
} from '../controllers/projects.js';

export const projectRoutes = Router();

projectRoutes.post('/', createProject);
projectRoutes.get('/', listProjects);
projectRoutes.get('/:id', getProjectById);
projectRoutes.patch('/:id/status', updateProjectStatus);
projectRoutes.delete('/:id', deleteProject);
