import React, { useState } from 'react';
import { ChatbotPanel } from './ChatbotPanel';
import './chatbot.css';

export const ChatbotIcon: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const closeChat = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button 
        className="chatbot-icon" 
        onClick={toggleChat}
        aria-label="Open Vera Assistant"
      >
        V
      </button>
      {isOpen && <ChatbotPanel onClose={closeChat} />}
    </>
  );
};
