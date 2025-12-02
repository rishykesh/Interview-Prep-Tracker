function FilterBar({ filters, setFilters }) {
  const handleTopicChange = (e) => {
    setFilters({
      ...filters,
      topic: e.target.value === 'All' ? '' : e.target.value
    });
  };

  const handleStatusChange = (e) => {
    setFilters({
      ...filters,
      status: e.target.value === 'All' ? '' : e.target.value
    });
  };

  return (
    <div style={{ marginBottom: '30px', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '15px' }}>Filters</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Topic</label>
          <select
            value={filters.topic || 'All'}
            onChange={handleTopicChange}
            style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '4px', minWidth: '150px' }}
          >
            <option value="All">All</option>
            <option value="DSA">DSA</option>
            <option value="OS">OS</option>
            <option value="DBMS">DBMS</option>
            <option value="CN">CN</option>
            <option value="TOC">TOC</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Status</label>
          <select
            value={filters.status || 'All'}
            onChange={handleStatusChange}
            style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '4px', minWidth: '150px' }}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Solved">Solved</option>
            <option value="Need Revision">Need Revision</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;





