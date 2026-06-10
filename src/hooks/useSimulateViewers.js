import { useState, useEffect } from 'react';

export function useSimulateViewers(initialCount) {
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => {
        const change = Math.floor(Math.random() * 11) - 5; // -5 to +5
        return Math.max(0, prev + change);
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return count;
}
