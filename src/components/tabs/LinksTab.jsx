import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LinksTab.css';

const DUMMY_MATERIALS = [
  {
    id: 1,
    title: 'Apostila Completa - Módulo 1',
    type: 'pdf',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80',
    description: 'Material em PDF para acompanhamento das aulas.',
  },
  {
    id: 2,
    title: 'Vídeo Complementar',
    type: 'video',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=300&q=80',
    description: 'Assista a este vídeo para fixar o conteúdo.',
  }
];

export function LinksTab() {
  const navigate = useNavigate();

  return (
    <div className="links-tab">
      <div className="links-list">
        {DUMMY_MATERIALS.map(material => (
          <div 
            key={material.id} 
            className="link-card" 
            onClick={() => navigate(`/material/${material.id}`)}
          >
            <img src={material.image} alt={material.title} className="link-img" />
            <div className="link-content">
              <h3 className="link-title">{material.title}</h3>
              <p className="link-desc">{material.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
