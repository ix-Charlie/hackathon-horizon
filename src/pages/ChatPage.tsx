import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus,
  Search,
  MessageSquare,
  Scale,
  BrainCircuit,
  SearchCode,
  FileSearch,
  ChevronDown,
  PenTool,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Share2,
  RefreshCw,
  MoreVertical,
  ArrowUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockMessages, suggestedPrompts } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function ChatPage() {
  const [messages, setMessages] = useState(mockMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      session_id: 'chat-1',
      role: 'user' as const,
      content: inputValue,
      created_at: new Date().toISOString()
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        session_id: 'chat-1',
        role: 'assistant' as const,
        content: "I've analyzed your request. Based on the documents in this vault, the most relevant precedents suggest a strong defense based on the 'Doctrine of Substantial Completion'. Would you like me to draft a summary memo for your review?",
        created_at: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="flex h-full flex-col bg-[#0A0A0A]">
      {/* Centered Content Container */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full relative">
        <ScrollArea className="flex-1 px-4 py-8" viewportRef={scrollRef}>
          <div className="space-y-12 pb-12">
            {messages.length === 0 ? (
              <div className="h-[60vh] flex flex-col items-center justify-center text-center px-6">
                <h2 className="text-3xl font-medium mb-12 text-[#F4F4F5]">Hello! How can I assist you today?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                  {suggestedPrompts.map((p, i) => (
                    <button 
                      key={i} 
                      onClick={() => setInputValue(p.label)}
                      className="p-4 bg-[#0F0F0F] border border-[#1A1A1A] rounded-2xl hover:border-[#262626] transition-all text-xs font-medium flex items-center gap-3 text-left group"
                    >
                      <p.icon className="h-4 w-4 text-[#71717A]" />
                      <span className="text-[#A1A1AA] group-hover:text-white transition-colors">{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={cn(
                    "flex flex-col group",
                    msg.role === 'user' ? "items-end" : "items-start"
                  )}
                >
                  <div className={cn(
                    "max-w-[85%] px-4 py-2.5 rounded-2xl text-[14px] leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-[#1A1A1A] text-white" 
                      : "text-[#F4F4F5] bg-transparent pl-0"
                  )}>
                    {msg.content.split('\n').map((line, i) => (
                      <p key={i} className={i > 0 ? "mt-2" : ""}>{line}</p>
                    ))}
                  </div>
                  
                  {msg.role === 'assistant' && (
                    <div className="flex items-center gap-1 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-[#52525B] hover:text-white transition-colors"><Copy className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 text-[#52525B] hover:text-white transition-colors"><ThumbsUp className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 text-[#52525B] hover:text-white transition-colors"><ThumbsDown className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 text-[#52525B] hover:text-white transition-colors"><Share2 className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 text-[#52525B] hover:text-white transition-colors"><RefreshCw className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 text-[#52525B] hover:text-white transition-colors"><MoreVertical className="w-3.5 h-3.5" /></button>
                    </div>
                  )}
                </div>
              ))
            )}
            {isTyping && (
              <div className="bg-transparent text-[#71717A] text-[13px] flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-[#52525B] rounded-full animate-pulse" />
                Horizon is thinking...
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Floating Input Area */}
        <div className="px-4 pb-6 pt-2">
          <div className="flex items-center gap-1.5 mb-2 px-1">
            <button className="flex items-center gap-1.5 text-[11px] font-medium text-[#71717A] hover:text-white px-2 py-1 rounded transition-colors group">
              <span>Modes</span>
              <ChevronDown className="w-3 h-3 opacity-50 group-hover:opacity-100" />
            </button>
            <div className="flex bg-[#0F0F0F] rounded-lg p-0.5 border border-[#1A1A1A]">
              {['Auto', 'Research', 'Contracts', 'Compare', 'Summary', 'Drafting'].map(mode => (
                <button 
                  key={mode} 
                  className={cn(
                    "px-3 py-1 text-[11px] font-medium rounded transition-all",
                    mode === 'Auto' ? "bg-[#1A1A1A] text-white shadow-sm" : "text-[#71717A] hover:text-white"
                  )}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <button className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full border border-[#262626] text-[#A1A1AA] hover:bg-[#1A1A1A] transition-all">
              <Plus className="h-4 w-4" />
            </button>
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask Horizon anything..."
              rows={1}
              className="w-full bg-[#0F0F0F] border border-[#1A1A1A] rounded-2xl pl-14 pr-14 py-4 text-[14px] text-white placeholder-[#52525B] focus:outline-none focus:border-[#262626] resize-none min-h-[56px] transition-all"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full transition-all",
                inputValue.trim() ? "bg-white text-black hover:bg-[#E4E4E7]" : "bg-[#1A1A1A] text-[#52525B]"
              )}
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
          <p className="text-[10px] text-[#52525B] text-center mt-3">
            Horizon can make mistakes. Verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
