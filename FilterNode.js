// src/nodes/filterNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      fields={[{
        label: 'Condition',
        component: (
          <input
            type="text"
            placeholder="e.g. value > 10"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            style={{
              background: '#0f172a', border: '1px solid #334155',
              borderRadius: '6px', color: '#e2e8f0',
              padding: '4px 8px', fontSize: '12px', width: '100%',
            }}
          />
        ),
      }]}
      inputs={[{ id: 'data', label: 'data' }]}
      outputs={[
        { id: 'true',  label: 'true',  style: { top: '35%' } },
        { id: 'false', label: 'false', style: { top: '65%' } },
      ]}
    />
  );
};