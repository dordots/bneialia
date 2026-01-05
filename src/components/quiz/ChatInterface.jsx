import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export default function ChatInterface({ messages, onSendMessage, isLoading, hasCompleted }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading && !hasCompleted) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-full" dir="rtl">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        <AnimatePresence mode="popLayout">
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.role === 'user' ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-6 py-4 ${
                  message.role === 'user'
                    ? 'bg-gray-100 border border-gray-200 text-gray-900'
                    : message.type === 'failure'
                    ? 'bg-red-50 border border-red-200 text-gray-900'
                    : message.type === 'success'
                    ? 'bg-[#007AFF]/10 border border-[#007AFF]/30 text-gray-900'
                    : 'bg-white border border-gray-200 text-gray-900'
                }`}
              >
                {message.role === 'assistant' && (
                  <p className="text-[#007AFF] text-xs font-bold mb-2 flex items-center gap-2">
                    {message.type === 'success' ? '🦁 הרב' : message.type === 'failure' ? '❌ נכשלת' : '🔥 המבחן'}
                  </p>
                )}
                <p className="text-base md:text-lg leading-relaxed whitespace-pre-wrap">
                  {message.content}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-end"
          >
            <div className="bg-white border border-gray-200 rounded-2xl px-6 py-4 flex items-center gap-3 shadow-sm">
              <Loader2 className="w-5 h-5 text-[#007AFF] animate-spin" />
              <span className="text-gray-600">המבחן מנתח את התשובה שלך...</span>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      {!hasCompleted && (
        <div className="border-t border-gray-200 p-4 bg-white/80 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="כתוב את התשובה שלך..."
              disabled={isLoading}
              className="flex-1 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 resize-none min-h-[60px] max-h-[120px]"
              rows={2}
            />
            <Button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-[#007AFF] hover:bg-[#0051D5] text-white px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
          <p className="text-gray-500 text-xs mt-2 text-center">
            לחץ Enter לשליחה | Shift+Enter לשורה חדשה
          </p>
        </div>
      )}
    </div>
  );
}