function StatsCards({ stats }) {
  return (
    <div className="stats-container">

      <div className="stat-card">
        <h3>Total Records</h3>
        <p>{stats.totalRecords}</p>
      </div>

      <div className="stat-card">
        <h3>Duplicate Groups</h3>
        <p>{stats.duplicateGroups}</p>
      </div>

      <div className="stat-card">
        <h3>Redundant Records</h3>
        <p>{stats.redundantRecords}</p>
      </div>

      <div className="stat-card">
        <h3>Clean Records</h3>
        <p>{stats.cleanRecords}</p>
      </div>

    </div>
  );
}

export default StatsCards;