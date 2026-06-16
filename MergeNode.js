// src/nodes/mergeNode.js

import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="Merge"
      fields={[{
        component: (
          <div style={{ fontSize: '12px', color: '#94a3b8', padding: '4px 0' }}>
            Merges two inputs into one output.
          </div>
        ),
      }]}
      inputs={[
        { id: 'input1', label: 'input 1', style: { top: '35%' } },
        { id: 'input2', label: 'input 2', style: { top: '65%' } },
      ]}
      outputs={[{ id: 'merged', label: 'merged' }]}
    />
  );
};