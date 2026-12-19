const STATUS_OPTIONS = ["All", "Want to Read", "Reading", "Completed"];

export default function BookFilters({
  statusFilter,
  onStatusChange,
  tagFilter,
  onTagChange,
  tags,
  onClear,
  isFiltering,
}) {
  return (
    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((option) => (
          <button
            key={option}
            onClick={() => onStatusChange(option)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              statusFilter === option
                ? "border-moss bg-moss text-white"
                : "border-sand hover:bg-sand"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <select
          value={tagFilter}
          onChange={(e) => onTagChange(e.target.value)}
          className="rounded-lg border border-sand bg-white px-3 py-1.5 text-xs outline-none focus:border-moss"
        >
          <option value="All">All tags</option>
          {tags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>

        {isFiltering && (
          <button
            onClick={onClear}
            className="text-xs font-medium text-moss hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}