import './SearchFilter.css'

function SearchFilter({
  search,
  companyFilter,
  companies,
  onSearchChange,
  onFilterChange,
}) {
  return (
    <div className="controls">
      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={onSearchChange}
      />

      <select
        value={companyFilter}
        onChange={onFilterChange}
      >
        {companies.map((company) => (
          <option key={company} value={company}>
            {company}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SearchFilter

