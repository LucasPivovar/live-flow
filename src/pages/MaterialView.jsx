import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Video } from 'lucide-react';
import './MaterialView.css';

const MATERIALS_DB = {
  '1': {
    title: 'Apostila Completa - Módulo 1',
    type: 'pdf',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    description: 'Material em PDF para acompanhamento das aulas. Leia atentamente os capítulos iniciais para melhor compreensão do conteúdo ensinado na transmissão ao vivo.',
  },
  '2': {
    title: 'Vídeo Complementar',
    type: 'video',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    description: 'Assista a este vídeo para fixar o conteúdo. Nele abordamos de forma prática os exemplos citados durante a aula magna.',
  }
};

export function MaterialView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const material = MATERIALS_DB[id];

  if (!material) {
    return (
      <div className="material-page-container not-found">
        <h2>Material não encontrado</h2>
        <button className="btn-secondary" onClick={() => navigate(-1)}>Voltar</button>
      </div>
    );
  }

  return (
    <div className="material-page-container">
      <header className="material-page-header">
        <button className="material-back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          Voltar
        </button>
        <h1 className="material-page-title">
          {material.type === 'pdf' ? <FileText size={24} /> : <Video size={24} />}
          {material.title}
        </h1>
      </header>

      <div className="material-page-content">
        {material.type === 'pdf' ? (
          <div className="pdf-container">
            <iframe 
              src={material.url} 
              className="pdf-iframe" 
              title={material.title}
            />
          </div>
        ) : (
          <div className="video-content-container">
            <div className="video-wrapper">
              <video 
                src={material.url} 
                controls 
                autoPlay 
                className="material-page-video"
              />
            </div>
            <div className="text-wrapper glass-panel">
              <h3>Descrição do Material</h3>
              <p>{material.description}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
