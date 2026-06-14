import React, { useState } from 'react';
import { Database, Lock, User, ChevronRight } from 'lucide-react';

export default function ConnectionModal({ onConnect }) {
  const [url, setUrl] = useState('jdbc:postgresql://localhost:5432/postgres');
  const [username, setUsername] = useState('postgres');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const response = await fetch(`${apiUrl}/api/v1/database/connect`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, username, password }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to connect');
      
      onConnect(data.sessionId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 50, backdropFilter: 'blur(4px)' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '32px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'inline-flex', padding: '12px', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.2)', marginBottom: '16px' }}>
            <Database size={32} color="var(--accent-purple)" />
          </div>
          <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 600 }}>Connect Database</h2>
          <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)' }}>Enter your credentials to begin</p>
        </div>

        {error && <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.2)', border: '1px solid rgba(239, 68, 68, 0.5)', borderRadius: '8px', color: '#fca5a5', marginBottom: '16px', fontSize: '14px' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>JDBC URL</label>
            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px' }}>
              <Database size={16} color="var(--text-secondary)" style={{ marginRight: '8px' }} />
              <input type="text" value={url} onChange={e => setUrl(e.target.value)} style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }} required />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>Username</label>
            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px' }}>
              <User size={16} color="var(--text-secondary)" style={{ marginRight: '8px' }} />
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }} required />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>Password</label>
            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px' }}>
              <Lock size={16} color="var(--text-secondary)" style={{ marginRight: '8px' }} />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }} required />
            </div>
          </div>

          <button type="submit" disabled={loading} style={{ background: 'linear-gradient(to right, var(--accent-purple), var(--accent-blue))', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '8px', transition: 'opacity 0.2s' }}>
            {loading ? 'Connecting...' : <><span style={{ marginRight: '8px' }}>Connect</span><ChevronRight size={18} /></>}
          </button>
        </form>
      </div>
    </div>
  );
}
