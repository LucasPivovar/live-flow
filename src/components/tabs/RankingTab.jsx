import React from 'react';
import { ChevronDown } from 'lucide-react';
import './RankingTab.css';

export function RankingTab() {
  return (
    <div className="ranking-tab">
      <div className="ranking-section">
        <h3 className="section-title">
          <span className="flag-icon">🏁</span> DISPUTAS
        </h3>
        
        <div className="ranking-dropdown glass-panel">
          <div className="ranking-info">
            <div className="ranking-title">Ranking UNIX WEEK</div>
            <div className="ranking-status">
              <span className="status-dot"></span> Ao vivo • até 12/06, 16:00
            </div>
          </div>
          <ChevronDown size={20} className="dropdown-icon" />
        </div>
      </div>
    </div>
  );
}
