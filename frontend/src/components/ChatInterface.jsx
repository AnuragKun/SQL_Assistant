import React, { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';

export default function ChatInterface({ messages, onSendMessage, loading }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center' }}>
        <Bot size={24} color="var(--accent-purple)" style={{ marginRight: '12px' }} />
        <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>SQL Assistant</h2>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {messages.length === 0 && (
          <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <p>Connection successful!</p>
            <p style={{ fontSize: '14px' }}>Ask me anything about your data.</p>
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div key={idx} className="animate-fade-in" style={{ display: 'flex', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-start' }}>
            <div style={{ 
              background: msg.role === 'user' ? 'var(--accent-blue)' : 'rgba(255,255,255,0.05)', 
              borderRadius: '50%', padding: '8px', 
              marginLeft: msg.role === 'user' ? '12px' : 0, 
              marginRight: msg.role === 'ai' ? '12px' : 0 
            }}>
              {msg.role === 'user' ? <User size={16} color="white" /> : <Bot size={16} color="var(--accent-purple)" />}
            </div>
            
            <div style={{ 
              background: msg.role === 'user' ? 'var(--accent-blue)' : 'rgba(255,255,255,0.05)', 
              padding: '12px 16px', 
              borderRadius: '16px', 
              borderTopRightRadius: msg.role === 'user' ? 0 : '16px',
              borderTopLeftRadius: msg.role === 'ai' ? 0 : '16px',
              maxWidth: '80%',
              lineHeight: 1.5,
              fontSize: '15px'
            }}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="animate-slide-up" style={{ display: 'flex', alignItems: 'flex-start' }}>
             <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '50%', padding: '8px', marginRight: '12px' }}>
                <Bot size={16} color="var(--accent-purple)" />
             </div>
             <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', borderTopLeftRadius: 0, display: 'flex', gap: '6px', alignItems: 'center' }}>
               <div className="typing-dot"></div>
               <div className="typing-dot"></div>
               <div className="typing-dot"></div>
             </div>
          </div>
        )}
      </div>

      <div style={{ padding: '20px', borderTop: '1px solid var(--border-color)' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px' }}>
          <input 
            type="text" 
            value={input} 
            onChange={e => setInput(e.target.value)}
            placeholder="e.g. Show me the top 5 customers..."
            disabled={loading}
            style={{ 
              flex: 1, background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', 
              borderRadius: '24px', padding: '12px 20px', color: 'white', outline: 'none', fontSize: '15px' 
            }} 
          />
          <button 
            type="submit" 
            disabled={loading || !input.trim()}
            style={{ 
              background: 'var(--accent-purple)', border: 'none', borderRadius: '50%', 
              width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: loading || !input.trim() ? 'not-allowed' : 'pointer', opacity: loading || !input.trim() ? 0.5 : 1
            }}>
            <Send size={18} color="white" style={{ marginLeft: '2px' }} />
          </button>
        </form>
      </div>
    </div>
  );
}
