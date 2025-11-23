import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Minus, Sparkles } from 'lucide-react';
import { getChatResponse } from '../services/geminiService';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

const THEME = {
  colors: {
    gold: '#D4AF37',
  }
};

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Welcome to the World Cup Grooming Suite Concierge. How may I assist you with your grooming requirements today?'
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMsg = inputText.trim();
    setInputText('');
    setIsLoading(true);

    // Add User Message
    const newUserMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userMsg
    };
    setMessages(prev => [...prev, newUserMessage]);

    // Get AI Response
    const responseText = await getChatResponse(userMsg);

    const newAiMessage: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'ai',
      text: responseText
    };
    setMessages(prev => [...prev, newAiMessage]);
    setIsLoading(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 md:bottom-10 right-6 z-50 bg-[#D4AF37] hover:bg-white text-black p-4 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300 group"
        aria-label="Open Concierge Chat"
      >
        <MessageSquare size={24} className="group-hover:scale-110 transition-transform" />
      </button>
    );
  }

  return (
    <div className={`fixed z-50 transition-all duration-300 ease-in-out ${
      isMinimized 
        ? 'bottom-24 md:bottom-10 right-6 w-72 h-14' 
        : 'bottom-0 md:bottom-10 right-0 md:right-6 w-full md:w-[400px] h-[600px] md:h-[600px] max-h-[80vh]'
      }`}>
      
      <div className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-t-xl md:rounded-xl shadow-2xl flex flex-col h-full overflow-hidden backdrop-blur-xl">
        
        {/* Header */}
        <div className="bg-[#111] p-4 border-b border-white/5 flex justify-between items-center cursor-pointer" onClick={() => !isMinimized && setIsMinimized(!isMinimized)}>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></div>
            <div>
              <h3 className="text-[#D4AF37] font-serif font-bold text-sm tracking-widest uppercase">Concierge AI</h3>
              {!isMinimized && <p className="text-[10px] text-gray-500 uppercase tracking-wider">Live Assistance</p>}
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <button 
              onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }}
              className="hover:text-white p-1"
            >
              <Minus size={16} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); setIsOpen(false); setIsMinimized(false); }}
              className="hover:text-white p-1"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Chat Area */}
        {!isMinimized && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar bg-gradient-to-b from-[#050505] to-[#0A0A0A]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-sm text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#D4AF37] text-black font-medium'
                        : 'bg-[#1A1A1A] text-gray-200 border border-white/5'
                    }`}
                  >
                    {msg.sender === 'ai' && (
                        <div className="mb-2 opacity-50">
                            <Sparkles size={12} className="text-[#D4AF37]" />
                        </div>
                    )}
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#1A1A1A] p-4 rounded-sm border border-white/5 flex gap-1">
                    <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-[#111] border-t border-white/5">
              <form onSubmit={handleSend} className="flex gap-2 relative">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask about services, availability..."
                  className="flex-1 bg-[#050505] border border-white/10 text-white text-sm p-3 pr-10 rounded-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-gray-600 font-light"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputText.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#D4AF37] disabled:opacity-30 hover:text-white transition-colors p-1"
                >
                  <Send size={16} />
                </button>
              </form>
              <p className="text-[10px] text-gray-700 mt-2 text-center uppercase tracking-widest">
                AI Concierge may produce inaccuracies.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};