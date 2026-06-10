import React from 'react';
import { X } from 'lucide-react';
import './MaterialModal.css';

export function MaterialModal({ material, onClose }) {
  if (!material) return null;

  return (
    <div className="material-overlay" onClick={onClose}>
      <div className="material-container glass-panel" onClick={e => e.stopPropagation()}>
        <div className="material-header">
          <h2 className="material-title">{material.title}</h2>
          <button className="material-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <div className="material-content">
          {material.type === 'pdf' ? (
            <iframe 
              src={material.url} 
              className="material-iframe" 
              title={material.title}
            />
          ) : material.type === 'video' ? (
            <div className="material-video-wrapper">
              <video 
                src={material.url} 
                controls 
                autoPlay 
                className="material-video"
              />
              <div className="material-text">
                <p><strong>Descrição:</strong> {material.description}</p>
              </div>
            </div>
          ) : (
            <div className="material-text">
              <p>Conteúdo não suportado.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
