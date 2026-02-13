export function ProjectFilters({
  statusFilter,
  onStatusChange,
  search,
  onSearchChange,
  sortBy,
  onSortByChange,
  order,
  onOrderChange,
  statusOptions,
}) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2 bg-white"
      >
        {statusOptions.map((opt) => (
          <option key={opt.value || 'all'} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <input
        type="search"
        placeholder="Search by project or client name"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2 min-w-[200px]"
      />
      <div className="flex items-center gap-2">
        <span className="text-slate-600 text-sm">Sort by</span>
        <select
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value)}
          className="border border-slate-300 rounded px-3 py-2 bg-white"
        >
          <option value="createdAt">Created</option>
          <option value="startDate">Start date</option>
        </select>
        <select
          value={order}
          onChange={(e) => onOrderChange(e.target.value)}
          className="border border-slate-300 rounded px-3 py-2 bg-white"
        >
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
      </div>
    </div>
  );
}
