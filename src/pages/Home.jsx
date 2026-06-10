import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';

export function Home() {
  const navigate = useNavigate();

  const streams = [
    { id: 1, title: 'Transmissão Principal UNIX', viewers: 1204, image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500' },
    { id: 2, title: 'Bate-papo Exclusivo VIP', viewers: 432, image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500' },
    { id: 3, title: 'Sessão de Dúvidas Ao Vivo', viewers: 890, image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500' },
  ];

  return (
    <div className="app-layout" style={{ overflowY: 'auto' }}>
      <Header />
      <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', width: '100%', textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '16px', color: 'white' }}>Safex Broker Live Platform</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Acompanhe as transmissões, concorra a prêmios e interaja no chat.</p>
        <button 
          className="btn-primary" 
          onClick={() => navigate('/live/1')}
          style={{ marginBottom: '48px', padding: '12px 24px', fontSize: '16px' }}
        >
          Acessar Sala Principal
        </button>

        <h2 style={{ fontSize: '24px', marginBottom: '32px', color: 'white', textAlign: 'left' }}>Mais Transmissões</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          {streams.map(stream => (
            <div 
              key={stream.id} 
              className="glass-panel" 
              style={{ cursor: 'pointer', overflow: 'hidden', transition: 'transform 0.2s' }}
              onClick={() => navigate(`/live/${stream.id}`)}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <img src={stream.image} alt={stream.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <div style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '18px', color: 'white', marginBottom: '8px' }}>{stream.title}</h3>
                <div style={{ color: 'var(--accent-red)', fontSize: '14px', fontWeight: 'bold' }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-red)', marginRight: '6px' }}></span>
                  Ao Vivo • {stream.viewers} assistindo
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
