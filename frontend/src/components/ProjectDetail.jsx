import { useState, useEffect } from 'react';
import { fetchProjectById, updateProjectStatus } from '../api/projects';

const TRANSITIONS = {
  active: ['on_hold', 'completed'],
  on_hold: ['active', 'completed'],
  completed: [],
};

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString();
}

export function ProjectDetail({ projectId, onClose, onUpdated }) {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [statusError, setStatusError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchProjectById(projectId)
      .then((data) => {
        if (!cancelled) setProject(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Failed to load project');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [projectId]);

  const handleStatusChange = async (newStatus) => {
    if (!project) return;
    setStatusError(null);
    setUpdating(true);
    try {
      const updated = await updateProjectStatus(projectId, newStatus);
      setProject(updated);
    } catch (err) {
      setStatusError(err.message || err.data?.error || 'Update failed');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-10" onClick={onClose}>
        <div className="bg-white rounded-lg p-8 shadow-xl max-w-lg w-full mx-4" onClick={(e) => e.stopPropagation()}>
          <div className="text-slate-500">Loading project…</div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-10" onClick={onClose}>
        <div className="bg-white rounded-lg p-8 shadow-xl max-w-lg w-full mx-4" onClick={(e) => e.stopPropagation()}>
          <p className="text-red-600 mb-4">{error || 'Project not found'}</p>
          <button onClick={onClose} className="px-4 py-2 bg-slate-700 text-white rounded-lg">Close</button>
        </div>
      </div>
    );
  }

  const options = TRANSITIONS[project.status] ?? [];

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-10 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200 flex justify-between items-start">
          <h2 className="text-xl font-semibold">{project.name}</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 text-2xl leading-none"
          >
            ×
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <span className="text-slate-500 text-sm">Client</span>
            <p className="font-medium">{project.clientName}</p>
          </div>
          <div>
            <span className="text-slate-500 text-sm">Status</span>
            <p className="font-medium capitalize">{project.status.replace('_', ' ')}</p>
            {options.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {options.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleStatusChange(s)}
                    disabled={updating}
                    className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 rounded text-sm disabled:opacity-50"
                  >
                    Set to {s.replace('_', ' ')}
                  </button>
                ))}
              </div>
            )}
            {project.status === 'completed' && (
              <p className="text-slate-500 text-sm mt-1">Completed projects cannot change status.</p>
            )}
            {statusError && (
              <p className="text-red-600 text-sm mt-1">{statusError}</p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-slate-500 text-sm">Start date</span>
              <p>{formatDate(project.startDate)}</p>
            </div>
            <div>
              <span className="text-slate-500 text-sm">End date</span>
              <p>{formatDate(project.endDate)}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div>
              <span className="text-slate-500 text-sm">Created</span>
              <p className="text-sm">{formatDate(project.createdAt)}</p>
            </div>
            <div>
              <span className="text-slate-500 text-sm">Updated</span>
              <p className="text-sm">{formatDate(project.updatedAt)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
