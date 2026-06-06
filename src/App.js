import React, { useState } from 'react';
import Clock from './components/Clock';
import JobSelector from './components/JobSelector';
import JobMenu from './components/JobMenu';
import { jobLinks } from './data/jobLinks';

function App() {
  const [selectedJob, setSelectedJob] = useState('developer');

  return (
    <div style={{ 
      padding: '40px', 
      background: '#0f0f14', 
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ color: 'white', textAlign: 'center', marginBottom: '40px' }}>
        React Tasks
      </h1>
      
      {/* Задание 1: Часы */}
      <section style={{ marginBottom: '50px' }}>
        <h2 style={{ color: '#89b4fa', marginBottom: '20px' }}>📅 Task 1: Digital Clock</h2>
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Clock format="24" timezone="+3:00" />
          <Clock format="12" timezone="-4:00" />
          <Clock />
          <Clock format="12" timezone="+9:00" />
        </div>
      </section>

      {/* Задание 2: JobMenu */}
      <section>
        <h2 style={{ color: '#89b4fa', marginBottom: '20px' }}>💼 Task 2: Job Menu</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <JobSelector 
            jobs={jobLinks}
            selectedJob={selectedJob}
            onSelectJob={setSelectedJob}
          />
          <JobMenu jobData={jobLinks[selectedJob]} />
        </div>
      </section>
    </div>
  );
}

export default App;