// toolbar.js

import { DraggableNode } from './draggableNode';

const ALL_NODES = [
  // Original 4
  { type: 'customInput',  label: 'Input'     },
  { type: 'llm',          label: 'LLM'       },
  { type: 'customOutput', label: 'Output'    },
  { type: 'text',         label: 'Text'      },
  // 5 new nodes
  { type: 'filter',       label: 'Filter'    },
  { type: 'apiCall',      label: 'API Call'  },
  { type: 'note',         label: 'Note'      },
  { type: 'transform',    label: 'Transform' },
  { type: 'merge',        label: 'Merge'     },
];

export const PipelineToolbar = () => {
  return (
    <div className="toolbar">
      {/* Brand */}
      <div className="toolbar-brand">
        <div className="toolbar-brand-dot" />
        <span className="toolbar-brand-text">VectorShift</span>
      </div>

      {/* Node chips */}
      <span className="toolbar-label">Nodes</span>
      <div className="toolbar-nodes">
        {ALL_NODES.map(n => (
          <DraggableNode key={n.type} type={n.type} label={n.label} />
        ))}
      </div>
    </div>
  );
};