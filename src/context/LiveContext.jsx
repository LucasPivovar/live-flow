import React, { createContext, useState, useEffect, useContext } from 'react';

const LiveContext = createContext();

export function LiveProvider({ children }) {
  const [viewers, setViewers] = useState(1204);
  const [emojis, setEmojis] = useState([]);
  const [hasRegistered, setHasRegistered] = useState(() => {
    const saved = localStorage.getItem('hasRegistered');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('hasRegistered', hasRegistered);
  }, [hasRegistered]);

  // Simulate viewers global
  useEffect(() => {
    const interval = setInterval(() => {
      setViewers(prev => {
        const change = Math.floor(Math.random() * 11) - 5;
        return Math.max(0, prev + change);
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const triggerReaction = (emojiType = 'heart') => {
    const id = Date.now() + Math.random();
    const left = 70 + Math.random() * 20; // 70-90%
    setEmojis(prev => [...prev.slice(-15), { id, left, type: emojiType }]);
    
    setTimeout(() => {
      setEmojis(prev => prev.filter(e => e.id !== id));
    }, 3000);
  };

  return (
    <LiveContext.Provider value={{ viewers, emojis, triggerReaction, hasRegistered, setHasRegistered }}>
      {children}
    </LiveContext.Provider>
  );
}

export const useLiveContext = () => useContext(LiveContext);
