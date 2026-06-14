import React from 'react';
import { Database, Code, Lightbulb, Download } from 'lucide-react';

export default function ResultsPanel({ result }) {
  if (!result) {
    return (
      <div className="glass-panel" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
        <div style={{ textAlign: 'center' }}>
          <Database size={48} style={{ opacity: 0.2, margin: '0 auto 16px' }} />
          <p>Results will appear here</p>
        </div>
      </div>
    );
  }

  const { sql, data, insight } = result;
  const columns = data && data.length > 0 ? Object.keys(data[0]) : [];

  const exportToCSV = () => {
    if (!data || data.length === 0) return;
    
    // Create CSV header
    const csvRows = [columns.join(',')];
    
    // Add rows
    for (const row of data) {
      const values = columns.map(col => {
        const val = row[col] === null ? '' : String(row[col]);
        // Escape quotes and wrap in quotes if it contains a comma or quote
        return `"${val.replace(/"/g, '""')}"`;
      });
      csvRows.push(values.join(','));
    }
    
    // Trigger download
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'query_results.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto', padding: '4px' }}>
      
      {/* Insight Section */}
      {insight && (
        <div className="glass-panel animate-slide-up delay-100" style={{ padding: '20px', borderLeft: '4px solid var(--accent-teal)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px', color: 'var(--accent-teal)', fontWeight: 600 }}>
            <Lightbulb size={18} style={{ marginRight: '8px' }} />
            AI Insight
          </div>
          <div style={{ color: 'var(--text-primary)', lineHeight: 1.6 }}>{insight}</div>
        </div>
      )}

      {/* Data Table */}
      <div className="glass-panel animate-slide-up delay-200" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontWeight: 600 }}>
            <Database size={18} color="var(--accent-blue)" style={{ marginRight: '8px' }} />
            Query Results <span style={{ marginLeft: '8px', fontSize: '12px', background: 'rgba(59, 130, 246, 0.2)', padding: '2px 8px', borderRadius: '12px', color: 'var(--accent-blue)' }}>{data ? data.length : 0} rows</span>
          </div>
          {data && data.length > 0 && (
            <button onClick={exportToCSV} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
              <Download size={14} /> Export CSV
            </button>
          )}
        </div>
        
        <div style={{ overflow: 'auto', flex: 1 }}>
          {data && data.length > 0 ? (
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: 'rgba(0,0,0,0.3)', position: 'sticky', top: 0, backdropFilter: 'blur(8px)' }}>
                <tr>
                  {columns.map(col => (
                    <th key={col} style={{ padding: '14px 20px', color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid var(--border-color)' }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr key={i} className="table-row-hover" style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.05)' }}>
                    {columns.map(col => (
                      <td key={col} style={{ padding: '14px 20px', fontSize: '14px', whiteSpace: 'nowrap' }}>
                        {row[col] !== null ? String(row[col]) : <span style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>null</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>No data returned</div>
          )}
        </div>
      </div>

      {/* SQL Code Block */}
      {sql && (
        <div className="glass-panel animate-slide-up delay-300" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '12px 20px', background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
            <Code size={14} style={{ marginRight: '8px' }} />
            Generated SQL
          </div>
          <div style={{ padding: '20px', overflowX: 'auto', background: 'rgba(0,0,0,0.5)' }}>
            <code style={{ fontFamily: 'monospace', color: '#c4b5fd', fontSize: '14px', whiteSpace: 'pre-wrap' }}>
              {sql}
            </code>
          </div>
        </div>
      )}

    </div>
  );
}
