import React, { useState } from 'react';
import ConnectionModal from './components/ConnectionModal';
import ChatInterface from './components/ChatInterface';
import ResultsPanel from './components/ResultsPanel';

export default function App() {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [currentResult, setCurrentResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleConnect = (id) => {
    setSessionId(id);
  };

  const handleSendMessage = async (question) => {
    // Add user message to UI
    setMessages(prev => [...prev, { role: 'user', content: question }]);
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const response = await fetch(`${apiUrl}/api/v1/database/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, question })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || data.error || 'Query failed');
      }

      // Add AI response to UI
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: `I've generated the SQL and retrieved ${data.data?.length || 0} rows. See the results panel.` 
      }]);
      
      setCurrentResult(data);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {!sessionId && <ConnectionModal onConnect={handleConnect} />}

      {/* Header */}
      <header style={{ padding: '16px 32px', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-blue))', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white' }}>SQL</div>
          <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 600, letterSpacing: '-0.02em' }}>AI Database Assistant</h1>
        </div>
      </header>

      {/* Main Layout */}
      <main style={{ flex: 1, display: 'flex', gap: '24px', padding: '24px', overflow: 'hidden' }}>
        
        {/* Left Column: Chat */}
        <div style={{ flex: '0 0 400px', height: '100%' }}>
          <ChatInterface 
            messages={messages} 
            onSendMessage={handleSendMessage} 
            loading={loading} 
          />
        </div>

        {/* Right Column: Results */}
        <div style={{ flex: 1, height: '100%' }}>
          <ResultsPanel result={currentResult} />
        </div>

      </main>
    </div>
  );
}
