import React from 'react';
import { LogOut } from 'lucide-react';
import './Header.css';

export function Header() {
  const handleExit = () => {
    localStorage.removeItem('hasRegistered');
    window.location.href = '/';
  };

  return (
    <header className="app-header">
      <div className="header-logo">
        <span className="logo-text">LiveFlow</span>
      </div>
      <button className="btn-exit" onClick={handleExit}>
        <LogOut size={16} />
        <span>Sair</span>
      </button>
    </header>
  );
}
