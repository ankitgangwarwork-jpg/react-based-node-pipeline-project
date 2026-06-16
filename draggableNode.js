// // draggableNode.js

// export const DraggableNode = ({ type, label }) => {
//     const onDragStart = (event, nodeType) => {
//       const appData = { nodeType }
//       event.target.style.cursor = 'grabbing';
//       event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
//       event.dataTransfer.effectAllowed = 'move';
//     };
  
//     return (
//       <div
//         className={type}
//         onDragStart={(event) => onDragStart(event, type)}
//         onDragEnd={(event) => (event.target.style.cursor = 'grab')}
//         style={{ 
//           cursor: 'grab', 
//           minWidth: '80px', 
//           height: '60px',
//           display: 'flex', 
//           alignItems: 'center', 
//           borderRadius: '8px',
//           backgroundColor: '#1C2536',
//           justifyContent: 'center', 
//           flexDirection: 'column'
//         }} 
//         draggable
//       >
//           <span style={{ color: '#fff' }}>{label}</span>
//       </div>
//     );
//   };
  
// draggableNode.js

// Icon map for each node type
const NODE_ICONS = {
  customInput:   '📥',
  customOutput:  '📤',
  llm:           '🤖',
  text:          '📝',
  filter:        '🔍',
  apiCall:       '🌐',
  note:          '📌',
  transform:     '⚙️',
  merge:         '🔀',
};

// Accent color per node type (dot indicator)
const NODE_COLORS = {
  customInput:   '#10b981',
  customOutput:  '#f59e0b',
  llm:           '#8b5cf6',
  text:          '#6366f1',
  filter:        '#ef4444',
  apiCall:       '#0ea5e9',
  note:          '#fbbf24',
  transform:     '#06b6d4',
  merge:         '#ec4899',
};

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  const icon  = NODE_ICONS[type]  || '⬡';
  const color = NODE_COLORS[type] || '#6366f1';

  return (
    <div
      className="draggable-node"
      draggable
      onDragStart={(e) => onDragStart(e, type)}
      style={{ '--node-accent': color }}
    >
      {/* Colored accent dot */}
      <span style={{
        width: 6,
        height: 6,
        borderRadius: '50%',
        background: color,
        boxShadow: `0 0 6px ${color}`,
        flexShrink: 0,
      }} />
      <span className="draggable-node-icon">{icon}</span>
      <span className="draggable-node-label">{label}</span>
    </div>
  );
};