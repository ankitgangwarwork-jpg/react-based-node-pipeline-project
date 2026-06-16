  // // llmNode.js

  // import { Handle, Position } from 'reactflow';

  // export const LLMNode = ({ id, data }) => {

  //   return (
  //     <div style={{width: 200, height: 80, border: '1px solid black'}}>
  //       <Handle
  //         type="target"
  //         position={Position.Left}
  //         id={`${id}-system`}
  //         style={{top: `${100/3}%`}}
  //       />
  //       <Handle
  //         type="target"
  //         position={Position.Left}
  //         id={`${id}-prompt`}
  //         style={{top: `${200/3}%`}}
  //       />
  //       <div>
  //         <span>LLM</span>
  //       </div>
  //       <div>
  //         <span>This is a LLM.</span>
  //       </div>
  //       <Handle
  //         type="source"
  //         position={Position.Right}
  //         id={`${id}-response`}
  //       />
  //     </div>
  //   );
  // }

// src/nodes/llmNode.js
// src/nodes/llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      fields={[
        {
          component: (
            <div style={{ fontSize: '12px', color: '#94a3b8', padding: '4px 0' }}>
              Connect a system prompt and user prompt to generate a response.
            </div>
          ),
        },
      ]}
      inputs={[
        { id: 'system', label: 'system',  style: { top: '35%' } },
        { id: 'prompt', label: 'prompt',  style: { top: '65%' } },
      ]}
      outputs={[
        { id: 'response', label: 'response' }
      ]}
    />
  );
};