// src/nodes/BaseNode.js

import { Handle, Position } from 'reactflow';

export const BaseNode = ({ 
  id, 
  title,        // Node ka naam — jaise "Input", "LLM", "Output"
  fields,       // Array of input fields — label + component
  inputs = [],  // Left side ke handles  [{id, label, style}]
  outputs = []  // Right side ke handles [{id, label, style}]
}) => {

  return (
    <div style={{
      width: 220,
      minHeight: 90,
      background: 'linear-gradient(135deg, #1e2a3a, #16202e)',
      border: '1.5px solid #3b82f6',
      borderRadius: '12px',
      padding: '10px 14px',
      boxShadow: '0 4px 20px rgba(59,130,246,0.15)',
      fontFamily: 'sans-serif',
      color: '#e2e8f0',
      position: 'relative',
    }}>

      {/* ── NODE TITLE ── */}
      <div style={{
        fontSize: '12px',
        fontWeight: '700',
        color: '#60a5fa',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        borderBottom: '1px solid #2d3f55',
        paddingBottom: '6px',
        marginBottom: '8px',
      }}>
        {title}
      </div>

      {/* ── INPUT HANDLES (Left side) ── */}
      {inputs.map((input) => (
        <div key={input.id}>
          {/* Handle ka label */}
          {input.label && (
            <div style={{
              position: 'absolute',
              left: '14px',
              fontSize: '10px',
              color: '#94a3b8',
              top: input.style?.top || 'auto',
            }}>
              {input.label}
            </div>
          )}
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            style={input.style || {}}
          />
        </div>
      ))}

      {/* ── FIELDS (Content area) ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {fields && fields.map((field, index) => (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {field.label && (
              <label style={{ fontSize: '11px', color: '#94a3b8' }}>
                {field.label}
              </label>
            )}
            {field.component}
          </div>
        ))}
      </div>

      {/* ── OUTPUT HANDLES (Right side) ── */}
      {outputs.map((output) => (
        <div key={output.id}>
          {output.label && (
            <div style={{
              position: 'absolute',
              right: '14px',
              fontSize: '10px',
              color: '#94a3b8',
              top: output.style?.top || 'auto',
            }}>
              {output.label}
            </div>
          )}
          <Handle
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            style={output.style || {}}
          />
        </div>
      ))}

    </div>
  );
};