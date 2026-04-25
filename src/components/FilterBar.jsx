export default function FilterBar({ filters, activeFilters, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = activeFilters.includes(filter.value)
        return (
          <button
            key={filter.value}
            onClick={() => onToggle(filter.value)}
            className="px-3 py-1.5 text-xs rounded-full border transition-all cursor-pointer"
            style={{
              backgroundColor: isActive ? 'var(--accent)' : 'transparent',
              borderColor: isActive ? 'var(--accent)' : 'var(--border-color)',
              color: isActive ? '#fff' : 'var(--text-secondary)',
            }}
          >
            {filter.label}
            {filter.count !== undefined && (
              <span className="ml-1 opacity-60">({filter.count})</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
