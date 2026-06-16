// src/nodes/apiNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const APINode = ({ id, data }) => {
  const [url,    setUrl]    = useState(data?.url    || '');
  const [method, setMethod] = useState(data?.method || 'GET');

  const inputStyle = {
    background: '#0f172a', border: '1px solid #334155',
    borderRadius: '6px', color: '#e2e8f0',
    padding: '4px 8px', fontSize: '12px', width: '100%',
  };

  return (
    <BaseNode
      id={id}
      title="API Call"
      fields={[
        {
          label: 'URL',
          component: (
            <input type="text" value={url}
              placeholder="https://api.example.com"
              onChange={(e) => setUrl(e.target.value)}
              style={inputStyle} />
          ),
        },
        {
          label: 'Method',
          component: (
            <select value={method}
              onChange={(e) => setMethod(e.target.value)}
              style={inputStyle}>
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>DELETE</option>
            </select>
          ),
        },
      ]}
      inputs={[{ id: 'body', label: 'body' }]}
      outputs={[
        { id: 'response', label: 'response', style: { top: '35%' } },
        { id: 'error',    label: 'error',    style: { top: '65%' } },
      ]}
    />
  );
};