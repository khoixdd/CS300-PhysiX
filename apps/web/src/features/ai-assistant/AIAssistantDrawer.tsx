import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';

interface AIAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIAssistantDrawer: React.FC<AIAssistantDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Array<{ id: string; sender: 'ai' | 'user'; text: string }>>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Hello! I am your PhysiX Lab AI Assistant. Ask me anything about simple pendulum equations, experimental errors, or step guidance!',
    },
  ]);
  const [input, setInput] = useState('');

  const quickPrompts = [
    'Why is period independent of mass?',
    'What is the small-angle approximation?',
    'How do I reduce manual timing error?',
  ];

  const handleSend = (text?: string) => {
    const query = text || input;
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: query }]);
    if (!text) setInput('');

    setTimeout(() => {
      let reply = 'Here is the physics explanation:';
      if (query.includes('mass')) {
        reply = 'The restoring force is F = -m*g*sin(θ), while inertial resistance is F = m*a. Because mass (m) appears on both sides of Newton’s second law (m*a = -m*g*sin θ), mass cancels out completely! Therefore, period T depends only on length (l) and gravity (g).';
      } else if (query.includes('small-angle')) {
        reply = 'For angles under 15° (approx 0.26 radians), sin(θ) ≈ θ in radians with less than 1% error. This linearizes the differential equation into simple harmonic motion with closed-form solution T = 2π√(l/g).';
      } else if (query.includes('error')) {
        reply = 'To minimize human reaction error, measure the time for 10 complete oscillations (t_10) and divide by 10 to obtain T = t_10 / 10. This dilutes reaction latency by a factor of 10!';
      } else {
        reply = `For "${query}": Keep other parameters constant while varying length (l) to verify the square root proportionality T ~ √l.`;
      }
      setMessages((prev) => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: reply }]);
    }, 400);
  };

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-14 bottom-0 w-80 md:w-96 bg-slate-900 border-l border-slate-800 z-40 shadow-2xl flex flex-col backdrop-blur">
      <div className="p-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-100">PhysiX AI Assistant</h3>
            <p className="text-[10.5px] text-slate-400">Contextual Physics Guidance</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.sender === 'ai' && (
              <div className="w-6 h-6 rounded-full bg-purple-600/30 border border-purple-500/40 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5 text-purple-300" />
              </div>
            )}
            <div
              className={`p-3 rounded-2xl max-w-[82%] leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-tl-none'
              }`}
            >
              {m.text}
            </div>
            {m.sender === 'user' && (
              <div className="w-6 h-6 rounded-full bg-blue-600/30 border border-blue-500/40 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5 text-blue-300" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-slate-800 bg-slate-950/50 space-y-1.5">
        <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Suggested:</span>
        <div className="flex flex-col gap-1">
          {quickPrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              className="text-left text-[11px] text-slate-300 hover:text-purple-300 bg-slate-800/60 hover:bg-slate-800 px-2 py-1 rounded border border-slate-800 truncate transition"
            >
              • {p}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 border-t border-slate-800 bg-slate-950/90 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask a physics question..."
          className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500"
        />
        <button
          onClick={() => handleSend()}
          className="p-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white transition active:scale-95"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
