function FilterBar({ filters, onFilterChange }) {
  function handleChange(field, value) {
    onFilterChange({ ...filters, [field]: value });
  }

  return (
    <div className="flex flex-wrap gap-4 mb-8 p-4 rounded-lg bg-white/5 border border-white/15">
      <label className="flex flex-col gap-1 text-sm">
        שם
        <input
          type="text"
          value={filters.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="סינון לפי שם"
          className="px-3 py-2 rounded-md border border-white/30 min-w-[140px] text-base bg-transparent"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        גיל
        <input
          type="text"
          value={filters.age}
          onChange={(e) => handleChange('age', e.target.value)}
          placeholder="סינון לפי גיל"
          className="px-3 py-2 rounded-md border border-white/30 min-w-[140px] text-base bg-transparent"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        כתובת
        <input
          type="text"
          value={filters.address}
          onChange={(e) => handleChange('address', e.target.value)}
          placeholder="סינון לפי כתובת"
          className="px-3 py-2 rounded-md border border-white/30 min-w-[140px] text-base bg-transparent"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        תיאור
        <input
          type="text"
          value={filters.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="סינון לפי תיאור"
          className="px-3 py-2 rounded-md border border-white/30 min-w-[140px] text-base bg-transparent"
        />
      </label>
    </div>
  );
}

export default FilterBar;
