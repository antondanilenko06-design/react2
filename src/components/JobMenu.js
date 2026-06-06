import React from 'react';

const JobMenu = ({ jobData }) => {
  if (!jobData) {
    return (
      <div style={{
        background: '#2a2a3a',
        padding: '40px',
        borderRadius: '12px',
        textAlign: 'center',
        color: '#a6adc8'
      }}>
        Please select a profession
      </div>
    );
  }

  return (
    <div style={{
      background: '#2a2a3a',
      padding: '20px',
      borderRadius: '12px'
    }}>
      <h3 style={{ color: '#89b4fa', marginBottom: '15px' }}>
        {jobData.title} Resources
      </h3>
      <ul style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '10px'
      }}>
        {jobData.links.map((link, index) => (
          <li key={index}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                padding: '12px 16px',
                background: '#1e1e2e',
                color: '#cba6f7',
                textDecoration: 'none',
                borderRadius: '8px',
                transition: 'all 0.2s ease',
                borderLeft: '3px solid #89b4fa'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#313244';
                e.target.style.transform = 'translateX(5px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#1e1e2e';
                e.target.style.transform = 'translateX(0)';
              }}
            >
              🔗 {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default JobMenu;