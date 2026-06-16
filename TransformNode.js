// src/nodes/transformNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(data?.transformType || 'Uppercase');

  return (
    <BaseNode
      id={id}
      title="Transform"
      fields={[{
        label: 'Operation',
        component: (
          <select
            value={transformType}
            onChange={(e) => setTransformType(e.target.value)}
            style={{
              background: '#0f172a', border: '1px solid #334155',
              borderRadius: '6px', color: '#e2e8f0',
              padding: '4px 8px', fontSize: '12px', width: '100%',
            }}
          >
            <option>Uppercase</option>
            <option>Lowercase</option>
            <option>Trim</option>
            <option>Reverse</option>
          </select>
        ),
      }]}
      inputs={[{ id: 'input', label: 'input' }]}
      outputs={[{ id: 'output', label: 'output' }]}
    />
  );
};