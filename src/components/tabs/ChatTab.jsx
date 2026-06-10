import React, { useState, useEffect, useRef } from 'react';
import { Smile } from 'lucide-react';
import './ChatTab.css';

const initialMessages = [
  { id: 1, user: 'Luiz', text: 'boraaa', initials: 'L' },
  { id: 2, user: 'Carlos gomes', text: 'top!', initials: 'C' },
  { id: 3, user: 'George', text: 'eu com o gui', initials: 'G' },
  { id: 4, user: 'JHONAS VELOSO', text: 'EU', initials: 'J' },
  { id: 5, user: 'Carlos gomes', text: 'eu', initials: 'C' },
  { id: 6, user: 'Amanda', text: 'ansiosa por essa live', initials: 'A' },
  { id: 7, user: 'Pedro H.', text: 'cheguei', initials: 'P' },
  { id: 8, user: 'Ana Silva', text: 'vamos com tudo', initials: 'A' },
  { id: 9, user: 'Lucas', text: '🔥🔥🔥', initials: 'L' },
  { id: 10, user: 'Marcos', text: 'aí sim', initials: 'M' }
];

export function ChatTab() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const dummyNames = ['Maria', 'João', 'Ana Silva', 'Pedro H.', 'Lucas', 'Camila', 'Rafael'];
    const dummyTexts = ['top demais', 'krl muito bom', '👏👏👏👏', 'cadê o link?', 'salveee', 'eu quero', 'sensacional', 'kkkkkk', '🔥🔥🔥'];
    
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        const randomName = dummyNames[Math.floor(Math.random() * dummyNames.length)];
        const randomText = dummyTexts[Math.floor(Math.random() * dummyTexts.length)];
        setMessages(prev => [...prev, {
          id: Date.now(),
          user: randomName,
          text: randomText,
          initials: randomName[0]
        }]);
      }
    }, 7000); // Decreased frequency
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, {
      id: Date.now(),
      user: 'You',
      text: input,
      initials: 'Y'
    }]);
    setInput('');
  };

  return (
    <div className="chat-tab">
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className="chat-message">
            <div className="chat-avatar">{msg.initials}</div>
            <div className="chat-content">
              <span className="chat-user">{msg.user}</span>
              <span className="chat-text">{msg.text}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form className="chat-input-area" onSubmit={handleSend}>
        <div className="chat-input-wrapper glass-panel">
          <Smile size={18} className="chat-emoji-icon" />
          <input 
            type="text" 
            placeholder="Diga algo..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn-primary chat-send-btn">
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
}
