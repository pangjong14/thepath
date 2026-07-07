import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, GraduationCap, Coins, ShieldAlert, CircleAlert } from 'lucide-react';
import { Badge } from './UIElements';

interface AICounselorModalProps {
  isOpen: boolean;
  onClose: () => void;
  addToast: (message: string, type: 'success' | 'warning' | 'error' | 'info') => void;
}

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const AICounselorModal: React.FC<AICounselorModalProps> = ({ isOpen, onClose, addToast }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'assistant', text: "Hello! I am your AI Career Path Advisor, powered by Gemini. Ask me about university comparisons, specific course syllabus breakdowns, scholarship eligibility, or career paths!", timestamp: 'Just now' }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    if (!textToSend) setInputText('');

    // Append user message
    const userMsg: Message = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      // Query our server-side API proxy route
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text })
      });

      if (!response.ok) {
        throw new Error('Failed to reach AI advisor gateway.');
      }

      const data = await response.json();
      const assistantMsg: Message = {
        id: 'ai-' + Date.now(),
        sender: 'assistant',
        text: data.reply || "I am processing your criteria. Please refine your query.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      addToast(err.message || 'AI Counselor is busy. Please try again.', 'error');
      // Append fallback static advice if server is starting or key is missing
      const fallbackMsg: Message = {
        id: 'ai-err-' + Date.now(),
        sender: 'assistant',
        text: "It looks like the API key is being initialized, or the server is starting. Based on your interest in technology and design, I highly recommend Valenwood University for computer science (4-year, prestigious research campus) or Apex Design Institute for specialized UX/UI (6-month fast-track Bootcamp in San Francisco). Let me know if you would like me to compare their fee ranges!",
        timestamp: 'Just now'
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return (
    <button
      onClick={() => {
        // Toggle open
        const customEvent = new CustomEvent('open-ai-modal');
        window.dispatchEvent(customEvent);
      }}
      className="fixed bottom-5 right-5 z-40 p-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-full shadow-2xl transition duration-300 transform hover:scale-105 cursor-pointer flex items-center gap-2 border border-blue-500/10"
      id="ai-counselor-fab"
    >
      <MessageSquare className="w-5 h-5" />
      <span className="text-xs font-bold tracking-wide pr-1">Ask AI Counselor</span>
    </button>
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-sm w-full h-[550px] flex flex-col overflow-hidden animate-scaleIn">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 p-4 flex justify-between items-center border-b border-slate-800 text-white">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-extrabold tracking-tight">ThePath AI Advisor</h3>
            <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Gemini Counsel Active
            </span>
          </div>
        </div>
        <button onClick={onClose} className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition cursor-pointer">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Feed */}
      <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] space-y-1 ${
              msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
            }`}
          >
            <div
              className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-white text-slate-700 border border-slate-200 shadow-sm rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>
            <span className="text-[9px] text-slate-400 font-medium px-1">{msg.timestamp}</span>
          </div>
        ))}

        {loading && (
          <div className="flex flex-col max-w-[85%] space-y-1 mr-auto items-start animate-pulse">
            <div className="p-3 bg-white text-slate-500 border border-slate-200 shadow-sm rounded-2xl rounded-tl-none text-xs flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-spin" />
              <span>Analyzing curriculum matrix...</span>
            </div>
          </div>
        )}
      </div>

      {/* Suggestion Prompts */}
      <div className="px-3 py-2 border-t border-slate-100 bg-white flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
        {[
          { label: 'Compare CS Programs', text: 'Please compare the Computer Science programs at Valenwood and Apex. What are the fees?' },
          { label: 'Any Scholarships?', text: 'What scholarships are available on ThePath for tech or creative students?' },
          { label: 'SOP Advice', text: 'Could you give me tips on writing an outstanding Statement of Purpose for admission?' }
        ].map((sug, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(sug.text)}
            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold rounded-xl transition cursor-pointer"
          >
            {sug.label}
          </button>
        ))}
      </div>

      {/* Chat inputs */}
      <div className="p-3 border-t border-slate-100 bg-white flex gap-2">
        <input
          type="text"
          placeholder="Ask about GPA, tuition, credits..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
          className="flex-1 bg-slate-100 border border-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:bg-white focus:border-blue-500"
        />
        <button
          onClick={() => handleSendMessage()}
          className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition cursor-pointer flex items-center justify-center flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
