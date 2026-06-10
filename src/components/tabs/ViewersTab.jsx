import React from 'react';
import './ViewersTab.css';

const viewers = [
  { name: 'Abnner Rodrigues', initials: 'A', color: '#ff4b4b' },
  { name: 'Adilson', initials: 'A', color: '#3b82f6' },
  { name: 'Adilson Souza', initials: 'A', color: '#a855f7' },
  { name: 'Alencar', initials: 'A', color: '#84cc16' },
  { name: 'Alex William', initials: 'A', color: '#eab308' },
  { name: 'Alexandra Teruya', initials: 'A', color: '#eab308' },
  { name: 'Alexsandro Saraiva Braz da Silva', initials: 'A', color: '#d946ef' },
  { name: 'Alissera', initials: 'A', color: '#3b82f6' },
  { name: 'Alisson', initials: 'A', color: '#84cc16' },
  { name: 'Amizadai Mansiglei da Silva', initials: 'A', color: '#3b82f6' },
];

export function ViewersTab() {
  return (
    <div className="viewers-tab">
      <div className="viewers-list">
        {viewers.map((v, i) => (
          <div key={i} className="viewer-item glass-panel">
            <div className="viewer-avatar" style={{ backgroundColor: v.color }}>
              {v.initials}
            </div>
            <span className="viewer-name">{v.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
