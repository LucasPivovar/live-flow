import React, { useState } from 'react';
import { MessageSquare, Users, Trophy, Link as LinkIcon, ChevronRight, FileText, Play, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ChatTab } from './tabs/ChatTab';
import { ViewersTab } from './tabs/ViewersTab';
import { RankingTab } from './tabs/RankingTab';
import { LinksTab } from './tabs/LinksTab';
import { useLiveContext } from '../context/LiveContext';
import './Sidebar.css';

export function Sidebar() {
  const [activeTab, setActiveTab] = useState('chat'); // chat, viewers, ranking, links
  const { viewers } = useLiveContext();
  const navigate = useNavigate();

  const renderTabContent = () => {
    switch(activeTab) {
      case 'chat': return <ChatTab />;
      case 'viewers': return <ViewersTab />;
      case 'ranking': return <RankingTab />;
      case 'links': return (
        <div className="tab-pane">
          <div className="links-list">
            <div className="link-item" onClick={() => navigate('/material/1')}>
              <img src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&q=80" alt="Apostila" className="link-banner" />
              <div className="link-info">
                <h4>Apostila Completa.pdf</h4>
                <p>Material de apoio da live de hoje</p>
              </div>
            </div>
            <div className="link-item" onClick={() => navigate('/material/2')}>
              <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&q=80" alt="Vídeo" className="link-banner" />
              <div className="link-info">
                <h4>Vídeo Complementar</h4>
                <p>Aprofundamento sobre o tema central</p>
              </div>
            </div>
            <div className="link-item" onClick={() => window.open('https://google.com', '_blank')}>
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80" alt="Planilha" className="link-banner" />
              <div className="link-info">
                <h4>Ferramenta Externa</h4>
                <p>Link direto pro sistema</p>
              </div>
            </div>
          </div>
        </div>
      );
      default: return <ChatTab />;
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-tabs">
        <button 
          className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          <MessageSquare size={16} /> CHAT
        </button>
        <button 
          className={`tab-btn ${activeTab === 'viewers' ? 'active' : ''}`}
          onClick={() => setActiveTab('viewers')}
        >
          <Users size={16} /> VIEWERS <span className="tab-badge">{viewers}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'ranking' ? 'active' : ''}`}
          onClick={() => setActiveTab('ranking')}
        >
          <Trophy size={16} /> RANKING
        </button>
        <button 
          className={`tab-btn ${activeTab === 'links' ? 'active' : ''}`}
          onClick={() => setActiveTab('links')}
        >
          <LinkIcon size={14} /> LINKS
        </button>
      </div>
      <div className="sidebar-content">
        {renderTabContent()}
      </div>
    </div>
  );
}
