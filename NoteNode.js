// src/nodes/noteNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || '');

  return (
    <BaseNode
      id={id}
      title="📝 Note"
      fields={[{
        component: (
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write your note here..."
            rows={3}
            style={{
              background: '#0f172a', border: '1px solid #334155',
              borderRadius: '6px', color: '#e2e8f0',
              padding: '6px 8px', fontSize: '12px',
              width: '100%', resize: 'none',
            }}
          />
        ),
      }]}
      inputs={[]}
      outputs={[]}
    />
  );
};