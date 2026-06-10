import React, { useState, useEffect } from 'react';
import '../App.css';
import { Header } from '../components/Header';
import { VideoSection } from '../components/VideoSection';
import { Sidebar } from '../components/Sidebar';
import { RegistrationModal } from '../components/RegistrationModal';
import { useLiveContext } from '../context/LiveContext';

export function LiveRoom() {
  const { hasRegistered } = useLiveContext();
  const [showModal, setShowModal] = useState(!hasRegistered);

  useEffect(() => {
    setShowModal(!hasRegistered);
  }, [hasRegistered]);

  return (
    <div className="app-layout">
      <Header />
      <div className="app-container">
        <main className="main-content">
          <VideoSection />
        </main>
        <aside className="sidebar-container">
          <Sidebar />
        </aside>
      </div>
      {showModal && <RegistrationModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
