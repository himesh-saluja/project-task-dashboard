import { PRIORITIES, STATUSES, prettyLabel } from "../utils/constants";

function FilterBar({ filters, onFilterChange, onReset }) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search by title or assigned person..."
        value={filters.searchText}
        onChange={(e) => onFilterChange("searchText", e.target.value)}
      />

      <select value={filters.status} onChange={(e) => onFilterChange("status", e.target.value)}>
        <option value="">All Statuses</option>
        {STATUSES.map((status) => (
          <option key={status} value={status}>{prettyLabel(status)}</option>
        ))}
      </select>

      <select value={filters.priority} onChange={(e) => onFilterChange("priority", e.target.value)}>
        <option value="">All Priorities</option>
        {PRIORITIES.map((priority) => (
          <option key={priority} value={priority}>{prettyLabel(priority)}</option>
        ))}
      </select>

      <button type="button" className="secondary-btn" onClick={onReset}>Reset</button>
    </div>
  );
}

export default FilterBar;
