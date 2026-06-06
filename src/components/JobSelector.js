import React from 'react';

const JobSelector = ({ jobs, selectedJob, onSelectJob }) => {
  return (
    <div style={{
      background: '#2a2a3a',
      padding: '20px',
      borderRadius: '12px',
      marginBottom: '20px'
    }}>
      <h3 style={{ color: 'white', marginBottom: '15px' }}>Select Your Profession:</h3>
      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        {Object.keys(jobs).map((jobKey) => (
          <label key={jobKey} style={{ color: 'white', cursor: 'pointer' }}>
            <input
              type="radio"
              name="profession"
              value={jobKey}
              checked={selectedJob === jobKey}
              onChange={() => onSelectJob(jobKey)}
              style={{ marginRight: '8px', cursor: 'pointer' }}
            />
            {jobs[jobKey].title}
          </label>
        ))}
      </div>
    </div>
  );
};

export default JobSelector;