import { deleteProject } from '../api/projects';

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString();
}

function StatusBadge({ status }) {
  const styles = {
    active: 'bg-green-100 text-green-800',
    on_hold: 'bg-amber-100 text-amber-800',
    completed: 'bg-slate-200 text-slate-700',
  };
  return (
    <span
      className={`px-2 py-0.5 rounded text-sm font-medium ${styles[status] ?? 'bg-slate-100'}`}
    >
      {status.replace('_', ' ')}
    </span>
  );
}

export function ProjectList({ projects, selectedId, onSelectProject, onDeleted }) {
  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Delete this project?')) return;
    try {
      await deleteProject(id);
      onDeleted?.();
    } catch (err) {
      alert(err.message || 'Delete failed');
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full">
        <thead className="bg-slate-100 border-b border-slate-200">
          <tr>
            <th className="text-left py-3 px-4 font-medium text-slate-700">Name</th>
            <th className="text-left py-3 px-4 font-medium text-slate-700">Client</th>
            <th className="text-left py-3 px-4 font-medium text-slate-700">Status</th>
            <th className="text-left py-3 px-4 font-medium text-slate-700">Start</th>
            <th className="text-left py-3 px-4 font-medium text-slate-700">End</th>
            <th className="w-20" />
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr
              key={p.id}
              onClick={() => onSelectProject(p.id)}
              className={`border-b border-slate-100 hover:bg-slate-50 cursor-pointer ${
                selectedId === p.id ? 'bg-slate-100' : ''
              }`}
            >
              <td className="py-3 px-4 font-medium">{p.name}</td>
              <td className="py-3 px-4 text-slate-600">{p.clientName}</td>
              <td className="py-3 px-4">
                <StatusBadge status={p.status} />
              </td>
              <td className="py-3 px-4 text-slate-600">{formatDate(p.startDate)}</td>
              <td className="py-3 px-4 text-slate-600">{formatDate(p.endDate)}</td>
              <td className="py-3 px-4">
                <button
                  type="button"
                  onClick={(e) => handleDelete(e, p.id)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
