// // inputNode.js

// import { useState } from 'react';
// import { Handle, Position } from './basenode';

// export const InputNode = ({ id, data }) => {
//   const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
//   const [inputType, setInputType] = useState(data.inputType || 'Text');

//   const handleNameChange = (e) => {
//     setCurrName(e.target.value);
//   };

//   const handleTypeChange = (e) => {
//     setInputType(e.target.value);
//   };

//   return (
//     <div style={{width: 200, height: 80, border: '1px solid black'}}>
//       <div>
//         <span>Input</span>
//       </div>
//       <div>
//         <label>
//           Name:
//           <input 
//             type="text" 
//             value={currName} 
//             onChange={handleNameChange} 
//           />
//         </label>
//         <label>
//           Type:
//           <select value={inputType} onChange={handleTypeChange}>
//             <option value="Text">Text</option>
//             <option value="File">File</option>
//           </select>
//         </label>
//       </div>
//       <Handle
//         type="source"
//         position={Position.Right}
//         id={`${id}-value`}
//       />
//     </div>
//   );
// }

// inputNode.js
// src/nodes/inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  // Shared input style
  const inputStyle = {
    background: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    color: '#e2e8f0',
    padding: '4px 8px',
    fontSize: '12px',
    width: '100%',
  };

  return (
    <BaseNode
      id={id}
      title="Input"
      fields={[
        {
          label: 'Name',
          component: (
            <input
              type="text"
              value={currName}
              onChange={(e) => setCurrName(e.target.value)}
              style={inputStyle}
            />
          ),
        },
        {
          label: 'Type',
          component: (
            <select
              value={inputType}
              onChange={(e) => setInputType(e.target.value)}
              style={inputStyle}
            >
              <option value="Text">Text</option>
              <option value="File">File</option>
            </select>
          ),
        },
      ]}
      inputs={[]}
      outputs={[{ id: 'value', label: 'output' }]}
    />
  );
};