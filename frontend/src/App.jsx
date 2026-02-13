import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ProjectDetail } from './components/ProjectDetail';

export default function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-slate-800 text-white py-4 px-6 shadow">
        <h1 className="text-xl font-semibold">Project Tracking System</h1>
      </header>
      <main className="max-w-6xl mx-auto p-6">
        <Dashboard
          selectedId={selectedId}
          onSelectProject={setSelectedId}
        />
        {selectedId && (
          <ProjectDetail
            projectId={selectedId}
            onClose={() => setSelectedId(null)}
            onUpdated={() => setSelectedId(null)}
          />
        )}
      </main>
    </div>
  );
}
