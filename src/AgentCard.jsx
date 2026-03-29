// src/AgentCard.jsx
import React from 'react';
import './AgentCard.css';

export default function AgentCard({ agent, status, output, isWaitingForApproval, onApprove, onReject }) {
  const isWarning = status === 'warning';
  const isActive = status === 'active';
  const isDone = status === 'done';

  return (
    <div className={`glass-card agent-card status-${status} ${isActive ? 'active-pulse' : ''}`}>
      <div className="agent-header">
        <div className="agent-title">
          <span className="agent-icon">{agent.icon}</span>
          <h3>{agent.name} {isWarning ? '⚠️' : ''}</h3>
        </div>
        <div className="agent-status-badge">
          {isActive ? 'Processing...' : isDone ? 'Completed' : isWarning ? 'Attention' : 'Waiting'}
        </div>
      </div>
      
      {output && (
        <div className="agent-output">
          <p>{output}</p>
        </div>
      )}

      {isWaitingForApproval && (
        <div className="human-approval-block">
          <p className="approval-text">Human approval required to proceed.</p>
          <div className="approval-actions">
            <button className="approve-btn" onClick={onApprove}>Approve ✓</button>
            <button className="reject-btn" onClick={onReject}>Reject ✕</button>
          </div>
        </div>
      )}
    </div>
  );
}
