import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot, User, Compass, GraduationCap, Award } from 'lucide-react';

export const AIChatFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: 'Hello! I am your AI education guide. Ask me about institutes, admissions, courses, or scholarships in Nagaland!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: '🎓 Top Engineering Institutes', text: 'Which are the top engineering colleges in Nagaland?' },
    { label: '💰 Nagaland Scholarships', text: 'What state and central scholarships are available for Nagaland students?' },
    { label: '⚖️ Compare Science Colleges', text: 'How do Kohima Science College and Dimapur Government College compare?' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend !== undefined ? textToSend : input;
    if (!query.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: query }]);
    if (textToSend === undefined) setInput('');
    setIsTyping(true);
    
    // Simulate AI response customized for Nagaland higher education
    setTimeout(() => {
      setIsTyping(false);
      let reply = 'Thank you for asking! I can help guide you through accredited colleges, admission eligibility, fee structures, and scholarship criteria across all 16 districts in Nagaland.';
      const qLower = query.toLowerCase();
      if (qLower.includes('engineering') || qLower.includes('tech')) {
        reply = 'Top engineering options include NIT Nagaland (Chümoukedima), School of Engineering & Technology (SET-NU Dimapur), and NIELIT Kohima for diploma/degree programs.';
      } else if (qLower.includes('scholarship') || qLower.includes('fee')) {
        reply = 'Major scholarships include the Post-Matric Scholarship for ST Students, NEC Merit Scholarship, and State Research Fellowships administered by Higher Education Nagaland.';
      } else if (qLower.includes('compare') || qLower.includes('science')) {
        reply = 'Kohima Science College Jotsoma is an autonomous NAAC "A" grade institute with outstanding lab facilities and NAAC accreditation, while Dimapur Govt College offers strong Arts & Commerce streams.';
      }
      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    }, 1200);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative flex items-center group cursor-pointer"
            >
              {/* Expanding Label Pill on Hover */}
              <motion.div
                initial={{ opacity: 0, x: 20, pointerEvents: 'none' }}
                whileHover={{ opacity: 1, x: 0 }}
                className="hidden sm:flex items-center gap-2 mr-3 px-4 py-2 rounded-full bg-[#1A231C]/90 text-[#E8EDE4] backdrop-blur-md border border-[#C6A15B]/40 shadow-xl text-xs font-bold tracking-wide transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Ask Path AI</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#C6A15B]/20 text-[#D4A373] uppercase tracking-wider">Guide</span>
              </motion.div>

              {/* Main Animated AI Button */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsOpen(true)}
                className="relative flex items-center justify-center p-4 sm:p-4.5 rounded-full bg-gradient-to-br from-[#263129] via-[#1A231C] to-[#0F1511] text-[#E8EDE4] shadow-[0_10px_35px_rgba(198,161,91,0.35)] hover:shadow-[0_15px_45px_rgba(198,161,91,0.55)] border border-[#C6A15B]/50 transition-all duration-500 overflow-hidden"
              >
                {/* Glowing Aura Outer Ring */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#C6A15B]/40 via-[#879A77]/30 to-[#D4A373]/40 blur-md group-hover:opacity-100 opacity-60 transition-opacity duration-500 animate-pulse" />
                
                {/* Animated Rotating Border Ring */}
                <div className="absolute -inset-0.5 rounded-full border border-dashed border-[#C6A15B]/40 animate-[spin_10s_linear_infinite]" />

                {/* Shimmer Light Sweep Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

                {/* Inner Icon Container */}
                <div className="relative z-10 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8">
                  <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-[#D4A373] drop-shadow-[0_2px_8px_rgba(212,163,115,0.8)] animate-pulse" />
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6A15B] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C6A15B]"></span>
                  </span>
                </div>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="absolute bottom-0 right-0 w-[calc(100vw-3rem)] sm:w-[420px] h-[580px] max-h-[85vh] bg-[#1A231C] rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.7)] border border-[#C6A15B]/40 flex flex-col overflow-hidden backdrop-blur-xl"
            >
              {/* Header */}
              <div className="p-4 border-b border-[#C6A15B]/20 bg-gradient-to-r from-[#263129] to-[#1A231C] flex items-center justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[#C6A15B]/5 opacity-50 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#C6A15B]/20 via-transparent to-transparent pointer-events-none" />
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#C6A15B] to-[#D4A373] flex items-center justify-center shadow-inner relative overflow-hidden border border-[#C6A15B]/40">
                    <div className="absolute inset-0 bg-white/20 animate-pulse mix-blend-overlay" />
                    <Bot className="w-5 h-5 text-[#1A231C]" />
                  </div>
                  <div>
                    <h3 className="text-[#E8EDE4] font-bold text-sm tracking-wide flex items-center gap-2">
                      Path AI Assistant
                      <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase bg-[#C6A15B]/20 text-[#D4A373] border border-[#C6A15B]/30 rounded-full">
                        Nagaland Edu
                      </span>
                    </h3>
                    <p className="text-[#A9B69C] text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5 mt-0.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      Instant Academic Guidance
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-[#A9B69C] hover:text-white hover:bg-white/10 rounded-full transition-colors relative z-10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin scrollbar-thumb-[#344238] scrollbar-track-transparent">
                {messages.map((msg, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    key={i} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                        msg.role === 'user' ? 'bg-gradient-to-br from-[#344238] to-[#263129] text-[#E8EDE4] border border-white/5' : 'bg-[#C6A15B]/15 text-[#C6A15B] border border-[#C6A15B]/30'
                      }`}>
                        {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </div>
                      <div className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed tracking-wide shadow-sm ${
                        msg.role === 'user' 
                          ? 'bg-[#344238] text-[#E8EDE4] rounded-tr-sm border border-white/10' 
                          : 'bg-gradient-to-br from-[#263129] to-[#1A231C] border border-[#C6A15B]/20 text-[#E3DCD2] rounded-tl-sm'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex gap-3 max-w-[85%] flex-row">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm bg-[#C6A15B]/10 text-[#C6A15B] border border-[#C6A15B]/20">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="p-3.5 rounded-2xl rounded-tl-sm bg-gradient-to-br from-[#263129] to-[#1A231C] border border-[#C6A15B]/20 flex items-center gap-1.5">
                        <motion.div className="w-1.5 h-1.5 bg-[#C6A15B] rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                        <motion.div className="w-1.5 h-1.5 bg-[#C6A15B] rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                        <motion.div className="w-1.5 h-1.5 bg-[#C6A15B] rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompt Chips */}
              {messages.length <= 2 && (
                <div className="px-4 py-2 border-t border-[#C6A15B]/10 bg-[#1A231C]/80 flex flex-col gap-1.5">
                  <p className="text-[10px] uppercase tracking-wider font-bold text-[#A9B69C]">Suggested Questions:</p>
                  <div className="flex flex-col gap-1">
                    {quickPrompts.map((qp, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(qp.text)}
                        className="text-left text-[11px] px-3 py-1.5 rounded-xl bg-[#263129] hover:bg-[#344238] text-[#E8EDE4] border border-[#C6A15B]/20 transition-all truncate flex items-center justify-between"
                      >
                        <span>{qp.label}</span>
                        <Sparkles className="w-3 h-3 text-[#C6A15B] shrink-0 ml-1" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="p-4 border-t border-[#C6A15B]/20 bg-[#1A231C] relative">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/30 to-transparent" />
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                  className="flex items-center gap-2 bg-[#263129] p-1.5 rounded-full border border-white/10 focus-within:border-[#C6A15B]/60 focus-within:bg-[#344238]/50 transition-all shadow-inner"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask AI about colleges, admissions..."
                    className="flex-1 bg-transparent text-[#E8EDE4] text-xs sm:text-sm px-4 focus:outline-none placeholder:text-[#6B746D]"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    className="w-9 h-9 rounded-full bg-gradient-to-r from-[#C6A15B] to-[#D4A373] flex items-center justify-center text-[#1A231C] disabled:opacity-40 disabled:grayscale transition-all shadow-md shrink-0 hover:shadow-lg hover:scale-105 active:scale-95"
                  >
                    <Send className="w-4 h-4 -ml-0.5" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

