// submit.js
// Part 4: sends nodes/edges to /pipelines/parse and shows styled result modal

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (s) => ({ nodes: s.nodes, edges: s.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading,  setLoading]  = useState(false);
  const [result,   setResult]   = useState(null);   // { num_nodes, num_edges, is_dag }
  const [error,    setError]    = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'Could not reach backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ── Bottom bar ── */}
      <div className="submit-bar">
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
        </span>

        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={loading || nodes.length === 0}
        >
          {loading ? (
            <>
              <span style={{ display: 'inline-block', animation: 'spin 0.8s linear infinite' }}>⟳</span>
              Analyzing…
            </>
          ) : (
            <>▶ Run Pipeline</>
          )}
        </button>

        {error && (
          <span style={{ fontSize: 12, color: '#ef4444' }}>⚠ {error}</span>
        )}
      </div>

      {/* ── Result modal ── */}
      {result && (
        <div className="alert-overlay" onClick={() => setResult(null)}>
          <div className="alert-box" onClick={e => e.stopPropagation()}>
            <div className="alert-header">
              <div className="alert-icon">📊</div>
              <span className="alert-title">Pipeline Analysis</span>
            </div>

            <div className="alert-stats">
              <div className="alert-stat">
                <div className="alert-stat-value">{result.num_nodes}</div>
                <div className="alert-stat-label">Nodes</div>
              </div>
              <div className="alert-stat">
                <div className="alert-stat-value">{result.num_edges}</div>
                <div className="alert-stat-label">Edges</div>
              </div>
              <div className="alert-stat">
                <div className={`alert-stat-value ${result.is_dag ? 'success' : 'danger'}`}>
                  {result.is_dag ? '✓' : '✗'}
                </div>
                <div className="alert-stat-label">Valid DAG</div>
              </div>
            </div>

            <div style={{
              padding: '10px 12px',
              background: result.is_dag ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
              border: `1px solid ${result.is_dag ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.25)'}`,
              borderRadius: 8,
              fontSize: 12,
              color: result.is_dag ? '#6ee7b7' : '#fca5a5',
              marginBottom: 16,
            }}>
              {result.is_dag
                ? '✅ This pipeline is a valid Directed Acyclic Graph. No cycles detected.'
                : '❌ This pipeline contains cycles and is not a valid DAG.'}
            </div>

            <button className="alert-close-btn" onClick={() => setResult(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* spin keyframe */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  );
};