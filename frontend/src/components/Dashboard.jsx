import { useState, useEffect } from 'react';
import { fetchProjects, createProject } from '../api/projects';
import { ProjectList } from './ProjectList';
import { ProjectFilters } from './ProjectFilters';
import { CreateProjectForm } from './CreateProjectForm';

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'on_hold', label: 'On hold' },
  { value: 'completed', label: 'Completed' },
];

export function Dashboard({ selectedId, onSelectProject }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [showCreate, setShowCreate] = useState(false);

  const loadProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProjects({
        status: statusFilter || undefined,
        search: search.trim() || undefined,
        sortBy,
        order,
      });
      setProjects(data);
    } catch (err) {
      setError(err.message || 'Failed to load projects');
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, [statusFilter, search, sortBy, order]);

  const handleCreate = async (body) => {
    try {
      await createProject(body);
      setShowCreate(false);
      loadProjects();
    } catch (err) {
      throw err;
    }
  };

  const noResults = !loading && !error && projects.length === 0;
  const emptyList = !loading && !error && !statusFilter && !search.trim() && projects.length === 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ProjectFilters
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          search={search}
          onSearchChange={setSearch}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          order={order}
          onOrderChange={setOrder}
          statusOptions={STATUS_OPTIONS}
        />
        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600"
        >
          New project
        </button>
      </div>

      {showCreate && (
        <CreateProjectForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreate(false)}
        />
      )}

      {loading && (
        <div className="py-12 text-center text-slate-500">Loading projects…</div>
      )}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}
      {emptyList && !showCreate && (
        <div className="py-12 text-center text-slate-500">
          No projects yet. Create one to get started.
        </div>
      )}
      {noResults && (statusFilter || search.trim()) && (
        <div className="py-12 text-center text-slate-500">
          No projects match the current filters.
        </div>
      )}
      {!loading && !error && projects.length > 0 && (
        <ProjectList
          projects={projects}
          selectedId={selectedId}
          onSelectProject={onSelectProject}
          onDeleted={loadProjects}
        />
      )}
    </div>
  );
}
