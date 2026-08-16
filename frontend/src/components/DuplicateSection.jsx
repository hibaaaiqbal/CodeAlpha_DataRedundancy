function DuplicateSection({ duplicates, resolveDuplicate }) {
  return (
    <div className="duplicates-section">
      <h2>Duplicate Records</h2>

      {duplicates.length === 0 ? (
        <p className="no-duplicates">
          No duplicate records found.
        </p>
      ) : (
        duplicates.map((group, index) => (
          <div className="duplicate-group" key={index}>

            <h3>
              Duplicate {group.type}: {group.value}
            </h3>

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {group.records.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>

                    <td>
                      <button
                        className="resolve-btn"
                        onClick={() => resolveDuplicate(user._id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        ))
      )}
    </div>
  );
}

export default DuplicateSection;