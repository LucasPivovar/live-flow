import React, { useState } from 'react';
import { Layers, Zap, MessageCircle, Plus, Heart, LogOut, Home, Video, BarChart2, Settings, Users } from 'lucide-react';
import { useLiveContext } from '../context/LiveContext';
import './Admin.css';

export function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const { viewers, triggerReaction } = useLiveContext();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="admin-container">
        <div className="admin-right-glow"></div>
        <div className="admin-left">
          <div className="admin-badge">
            <span className="live-dot"></span> Live <span className="admin-tag">ADMIN</span>
          </div>
          
          <h1 className="admin-title">
            Transmita ao vivo, <span className="highlight-text">sem complicação.</span>
          </h1>
          <p className="admin-description">
            Painel de controle pra criar lives, acompanhar viewers em tempo real e gerenciar o chat da sua audiência — tudo em um lugar.
          </p>

          <div className="features-list">
            <div className="feature-item">
              <div className="feature-icon"><Layers size={18} /></div>
              <div>
                <strong>Multi-live simultâneas</strong> — rode quantas transmissões quiser ao mesmo tempo.
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Zap size={18} /></div>
              <div>
                <strong>Latência baixa</strong> via WebRTC e LL-HLS pra fallback automático.
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><MessageCircle size={18} /></div>
              <div>
                <strong>Chat e presença</strong> integrados, com login Google ou convidado.
              </div>
            </div>
          </div>
          
          <div className="admin-footer-text">
            <span className="platform-dot"></span> Plataforma online • todos os sistemas operacionais
          </div>
        </div>

        <div className="admin-right">
          <div className="admin-login-card glass-panel">
            <div className="login-header">
              <span className="live-dot" style={{ backgroundColor: 'var(--accent-red)' }}></span> Live Unix
            </div>
            <h2 className="login-title">Bem-vindo de volta</h2>
            <p className="login-subtitle">Entre com sua conta de administrador pra gerenciar suas lives.</p>
            
            <form className="login-form" onSubmit={handleLogin}>
              <div className="input-group">
                <label>E-mail</label>
                <input type="email" placeholder="voce@empresa.com" required />
              </div>
              <div className="input-group">
                <label>Senha</label>
                <input type="password" placeholder="••••••••" required />
              </div>
              <button type="submit" className="btn-primary full-width" style={{ padding: '14px', marginTop: '8px' }}>
                Entrar
              </button>
            </form>
            <div className="login-help">
              Problemas pra entrar? Fale com o administrador da sua empresa.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Layout (Logged In)
  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">
          <span className="live-dot" style={{ backgroundColor: 'var(--accent-red)' }}></span> Admin
        </div>
        <nav className="sidebar-nav">
          <button className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}><Home size={20} /> <span className="nav-text">Visão Geral</span></button>
          <button className={`nav-item ${activeTab === 'lives' ? 'active' : ''}`} onClick={() => setActiveTab('lives')}><Video size={20} /> <span className="nav-text">Minhas Lives</span></button>
          <button className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => setActiveTab('reports')}><BarChart2 size={20} /> <span className="nav-text">Relatórios</span></button>
          <button className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}><Settings size={20} /> <span className="nav-text">Configurações</span></button>
        </nav>
        <button className="nav-item logout-btn" onClick={() => setIsLoggedIn(false)}>
          <LogOut size={20} /> <span className="nav-text">Sair</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h2 style={{ fontSize: '20px', fontWeight: 600 }}>
            {activeTab === 'overview' && 'Visão Geral'}
            {activeTab === 'lives' && 'Minhas Transmissões'}
            {activeTab === 'reports' && 'Relatórios e Métricas'}
            {activeTab === 'settings' && 'Configurações da Plataforma'}
          </h2>
          <div className="header-profile">
            <span>Administrador</span>
            <div className="profile-icon">A</div>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="dashboard-content">
            <div className="stats-grid">
              <div className="stat-card glass-panel">
                <div className="stat-icon"><Users size={24} color="#3b82f6" /></div>
                <div className="stat-info">
                  <span className="stat-label">Viewers Ativos</span>
                  <span className="stat-value">{viewers}</span>
                </div>
              </div>
              <div className="stat-card glass-panel">
                <div className="stat-icon"><Heart size={24} color="#ef4444" /></div>
                <div className="stat-info">
                  <span className="stat-label">Interações</span>
                  <span className="stat-value">3.2k</span>
                </div>
              </div>
              <div className="stat-card glass-panel">
                <div className="stat-icon"><Video size={24} color="#10b981" /></div>
                <div className="stat-info">
                  <span className="stat-label">Lives Ativas</span>
                  <span className="stat-value">1</span>
                </div>
              </div>
            </div>

            <div className="dashboard-panels">
              <div className="admin-section glass-panel">
                <h3 className="section-title">Ações Rápidas</h3>
                <p className="section-desc">Interaja com a live atual em tempo real.</p>
                <button 
                  type="button" 
                  className="btn-secondary full-width" 
                  onClick={() => triggerReaction('heart')}
                  style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', borderRadius: '8px', background: 'rgba(255, 75, 75, 0.1)', color: 'white', border: '1px solid var(--accent-red)' }}
                >
                  <Heart size={20} color="#ff4b4b" /> Enviar Chuva de Corações
                </button>
              </div>

              <div className="admin-section glass-panel">
                <h3 className="section-title">Criar Nova Live</h3>
                <p className="section-desc">Adicione uma nova transmissão à plataforma.</p>
                <form className="login-form" onSubmit={(e) => { e.preventDefault(); alert('Live criada com sucesso!'); }}>
                  <div className="input-group">
                    <label>Nome da Live</label>
                    <input type="text" placeholder="Ex: Aula Inaugural" required />
                  </div>
                  <div className="input-group">
                    <label>Link HLS (.m3u8) ou YouTube</label>
                    <input type="url" placeholder="https://..." required />
                  </div>
                  <button type="submit" className="btn-primary full-width mt-4" style={{ padding: '12px' }}>
                    <Plus size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Criar Transmissão
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'lives' && (
          <div className="dashboard-content">
            <h3 className="section-title" style={{marginBottom: '24px'}}>Transmissões Ativas</h3>
            <div className="glass-panel" style={{padding: '32px', textAlign: 'center'}}>
              <Video size={48} color="rgba(255,255,255,0.2)" style={{margin: '0 auto 16px'}} />
              <p style={{color: 'white', fontSize: '18px', fontWeight: 500, marginBottom: '8px'}}>Nenhuma outra live no momento</p>
              <p style={{color: 'var(--text-muted)'}}>Sua transmissão principal está rodando, mas não há streams secundários.</p>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="dashboard-content">
            <h3 className="section-title" style={{marginBottom: '24px'}}>Relatórios de Audiência</h3>
            <div className="glass-panel" style={{padding: '32px', textAlign: 'center'}}>
              <BarChart2 size={48} color="rgba(255,255,255,0.2)" style={{margin: '0 auto 16px'}} />
              <p style={{color: 'white', fontSize: '18px', fontWeight: 500, marginBottom: '8px'}}>Métricas Sendo Coletadas</p>
              <p style={{color: 'var(--text-muted)'}}>Gráficos de retenção e mapa de calor do chat estarão disponíveis ao final da live.</p>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="dashboard-content">
            <h3 className="section-title" style={{marginBottom: '24px'}}>Configurações do Sistema</h3>
            <div className="glass-panel" style={{padding: '32px'}}>
              <div className="input-group" style={{maxWidth: '400px', marginBottom: '24px'}}>
                <label>Nome da Empresa</label>
                <input type="text" defaultValue="Safex Broker" />
              </div>
              <div className="input-group" style={{maxWidth: '400px', marginBottom: '24px'}}>
                <label>Cor Principal (Tema)</label>
                <div style={{display: 'flex', gap: '12px', alignItems: 'center'}}>
                  <div style={{width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#ff4b4b'}}></div>
                  <input type="text" defaultValue="#ff4b4b" style={{flex: 1}} />
                </div>
              </div>
              <div className="input-group" style={{maxWidth: '400px', marginBottom: '32px'}}>
                <label>Chave API Externa</label>
                <input type="password" defaultValue="************************" />
              </div>
              <button className="btn-primary" style={{padding: '12px 24px'}}>Salvar Alterações</button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
