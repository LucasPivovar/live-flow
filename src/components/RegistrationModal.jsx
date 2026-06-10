import React, { useState } from 'react';
import { Trophy, Gift, Star, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLiveContext } from '../context/LiveContext';
import './RegistrationModal.css';

export function RegistrationModal({ onClose }) {
  const [viewMode, setViewMode] = useState('main');
  const { setHasRegistered } = useLiveContext();
  const navigate = useNavigate();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setHasRegistered(true);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-pulse-glow"></div>
      <div className="modal-container glass-panel">
        <div className={`modal-content fade-transition ${viewMode}`}>
          
          {viewMode === 'main' && (
            <>
              <div className="modal-header">
                <h2 className="modal-title">
                  <span className="gift-icon">🎁</span> Cadastre-se grátis
                </h2>
                <p className="modal-subtitle">
                  Acompanhe lives, acumule tempo no ranking e concorra a prêmios das disputas.
                </p>
              </div>

              <div className="benefits-grid">
                <div className="benefit-card active">
                  <Trophy size={20} className="benefit-icon" />
                  <span>RANKING</span>
                </div>
                <div className="benefit-card active">
                  <Gift size={20} className="benefit-icon" />
                  <span>PRÊMIOS</span>
                </div>
                <div className="benefit-card star">
                  <Star size={20} className="benefit-icon" />
                  <span>EXCLUSIVO</span>
                </div>
              </div>

              <div className="modal-actions">
                <button className="btn-primary full-width" onClick={() => setViewMode('signup')}>
                  Criar conta grátis
                </button>
                <button className="btn-secondary full-width" onClick={() => setViewMode('login')}>
                  Já tenho conta
                </button>
                <button className="btn-tertiary full-width" onClick={() => setViewMode('guest')}>
                  Continuar como visitante
                </button>
                <button className="btn-tertiary full-width" style={{ marginTop: '8px' }} onClick={() => { onClose(); navigate('/admin'); }}>
                  Acesso Restrito (Admin)
                </button>
              </div>
            </>
          )}

          {viewMode === 'login' && (
            <div className="form-view">
              <button className="back-btn" onClick={() => setViewMode('main')}><ArrowLeft size={20}/></button>
              <h2 className="modal-title">Bem-vindo de volta</h2>
              <p className="modal-subtitle">Insira seus dados para entrar.</p>
              <form className="modal-form" onSubmit={handleFormSubmit}>
                <input type="email" placeholder="E-mail" className="form-input" required />
                <input type="password" placeholder="Senha" className="form-input" required />
                <button type="submit" className="btn-primary full-width mt-4">Entrar</button>
              </form>
            </div>
          )}

          {viewMode === 'signup' && (
            <div className="form-view">
              <button className="back-btn" onClick={() => setViewMode('main')}><ArrowLeft size={20}/></button>
              <h2 className="modal-title">Criar Conta</h2>
              <p className="modal-subtitle">Preencha os dados abaixo.</p>
              <form className="modal-form" onSubmit={handleFormSubmit}>
                <input type="text" placeholder="Nome completo" className="form-input" required />
                <input type="email" placeholder="E-mail" className="form-input" required />
                <input type="password" placeholder="Senha" className="form-input" required />
                <button type="submit" className="btn-primary full-width mt-4">Cadastrar</button>
              </form>
            </div>
          )}

          {viewMode === 'guest' && (
            <div className="form-view">
              <button className="back-btn" onClick={() => setViewMode('main')}><ArrowLeft size={20}/></button>
              <h2 className="modal-title">Visitante</h2>
              <p className="modal-subtitle">Como devemos te chamar?</p>
              <form className="modal-form" onSubmit={handleFormSubmit}>
                <input type="text" placeholder="Seu nome" className="form-input" required autoFocus />
                <button type="submit" className="btn-primary full-width mt-4">Entrar como visitante</button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
