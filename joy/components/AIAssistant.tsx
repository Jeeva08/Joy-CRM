import React, { useState, useRef, useEffect } from 'react';
import { generateText } from '../services/geminiService';
import type { AIChatMessage } from '../types';
import { BotIcon, SendIcon } from './Icons';

const AIAssistant: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [messages, setMessages] = useState<AIChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    const userMessage: AIChatMessage = { role: 'user', content: prompt };
    setMessages(prev => [...prev, userMessage]);
    setPrompt('');
    setIsLoading(true);

    try {
      const response = await generateText(userMessage.content);
      const modelMessage: AIChatMessage = { role: 'model', content: response };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: AIChatMessage = { role: 'model', content: 'Sorry, I encountered an error. Please try again.' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const quickPrompts = [
    "Write a follow-up email for a client who hasn't replied.",
    "Summarize my meeting notes about the RK Interiors project.",
    "Generate a proposal outline for a website redesign.",
  ];

  return (
    <div className="p-6 flex flex-col h-full">
      <h1 className="text-3xl font-bold text-text-primary mb-6">AI Assistant</h1>
      <div className="flex-grow bg-card rounded-xl shadow-sm border border-border flex flex-col overflow-hidden">
        <div className="flex-grow p-6 overflow-y-auto space-y-6">
          {messages.length === 0 && (
            <div className="text-center text-text-secondary h-full flex flex-col justify-center">
              <BotIcon className="w-16 h-16 mx-auto text-primary mb-4" />
              <h2 className="text-2xl font-bold text-text-primary">How can I help you today?</h2>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                {quickPrompts.map((p, i) => (
                    <button key={i} onClick={() => setPrompt(p)} className="bg-gray-50 border border-border p-4 rounded-lg text-left hover:bg-gray-100 transition">
                        <p className="text-text-primary font-semibold">{p.split(" ").slice(0, 2).join(" ")}</p>
                        <p className="text-text-secondary text-sm">{p.split(" ").slice(2).join(" ")}</p>
                    </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((msg, index) => (
            <div key={index} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xl p-4 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-br-none' 
                  : 'bg-gray-100 text-text-primary rounded-bl-none'
              }`}>
                <p style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
             <div className="flex gap-4 justify-start">
               <div className="max-w-xl p-4 rounded-2xl bg-gray-100 text-text-primary rounded-bl-none">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-75"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-150"></div>
                  </div>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-4 border-t border-border">
          <form onSubmit={handleSubmit} className="flex items-center bg-gray-50 border border-border rounded-lg p-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask the AI to generate an email, summarize notes, or suggest ideas..."
              className="flex-grow bg-transparent text-text-primary placeholder-text-secondary focus:outline-none px-2"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="bg-primary p-2 rounded-md text-white disabled:bg-gray-200 disabled:text-text-secondary transition-colors"
            >
              <SendIcon className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;