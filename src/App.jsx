import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import AgentCard from './AgentCard';
import { usePipelineSimulation } from './usePipelineSimulation';

function App() {
  const [inputText, setInputText] = useState("Acme Corp is launching the new Quantum X1 laptop. It is the fastest laptop ever made and everyone should buy it immediately!");
  
  const {
    agents,
    pipelineState,
    logs,
    metrics,
    startSimulation,
    handleApprove,
    handleReject
  } = usePipelineSimulation();

  const logsEndRef = useRef(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="header-title">
          <span>🧠</span> Enterprise Content AI
        </h1>
        <div className="status-badge glass-card">
          <span className={`status-indicator ${pipelineState.isRunning ? 'active-pulse' : ''}`}></span> 
          {pipelineState.isRunning ? 'System Active' : 'System Ready'}
        </div>
      </header>

      <div className="dashboard-grid">
        {/* Left Panel: Input UI */}
        <div className="left-panel">
          <div className="glass-panel input-card">
            <div className="input-header">
              <h2>Raw Source Content</h2>
              <span className="badge">Input</span>
            </div>
            <p>Paste product docs or raw drafts here for processing.</p>
            <textarea 
              className="textarea-field" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter product description or context..."
              disabled={pipelineState.isRunning}
            />
            <button 
              className="run-btn" 
              onClick={() => startSimulation(inputText)}
              disabled={pipelineState.isRunning || pipelineState.waitingApproval}
            >
              {pipelineState.isRunning ? '⏳ Processing...' : '⚡ Run AI Pipeline'}
            </button>
          </div>
          
          <div className="glass-panel metrics-card">
            <h2>Impact Metrics</h2>
            <div className="metrics-grid">
              <div className="metric-item glass-card">
                <span className="metric-label">Time Saved</span>
                <span className="metric-value">{metrics ? metrics.timeSaved : '--'}</span>
              </div>
              <div className="metric-item glass-card">
                <span className="metric-label">Compliance</span>
                <span className="metric-value">{metrics ? metrics.complianceAutomated : '--'}</span>
              </div>
              <div className="metric-item glass-card" style={{gridColumn: '1 / -1'}}>
                <span className="metric-label">Publishing Speed</span>
                <span className="metric-value">{metrics ? metrics.speed : '--'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Panel: Pipeline Visualization */}
        <div className="center-panel">
          <div className="glass-panel pipeline-card">
            <div className="pipeline-header">
              <h2>Multi-Agent Pipeline</h2>
              <p>Orchestrating 6 specialized agents</p>
            </div>
            <div className="pipeline-steps">
              {agents.map((agent) => {
                const status = pipelineState.statuses[agent.id] || 'pending';
                const output = pipelineState.outputs[agent.id];
                const isWaiting = pipelineState.waitingApproval && agent.id === 'compliance' && status === 'warning';

                return (
                  <AgentCard 
                    key={agent.id}
                    agent={agent}
                    status={status}
                    output={output}
                    isWaitingForApproval={isWaiting}
                    onApprove={handleApprove}
                    onReject={handleReject}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Panel: Logs and Final Output */}
        <div className="right-panel">
          <div className="glass-panel logs-card">
            <h2>Live System Logs</h2>
            <div className="logs-container">
              {logs.length === 0 && (
                <div className="log-entry">
                  <span className="log-time">[System]</span> 
                  <span className="log-message">Ready to initialize workflow.</span>
                </div>
              )}
              {logs.map((log) => (
                <div key={log.id} className="log-entry">
                  <span className="log-time">[{log.time}]</span> 
                  <span className="log-message">{log.msg}</span>
                </div>
              ))}
              <div ref={logsEndRef} />
            </div>
          </div>
          
          <div className="glass-panel output-card">
            <h2>Final Output</h2>
            <div className={`output-content glass-card ${pipelineState.isComplete ? 'status-success' : 'status-pending'}`} style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
              {pipelineState.isComplete ? (
                <>
                  <p style={{marginBottom: '0.5rem', color: 'white'}}>{pipelineState.finalSynthesis}</p>
                  <p style={{fontSize: '0.85rem', color: 'var(--accent-green)'}}>✅ Ready for CEO review.</p>
                </>
              ) : (
                <p>Output will appear here after processing.</p>
              )}
            </div>
            
            {pipelineState.isComplete && (
              <div className="glass-card" style={{borderLeft: '4px solid var(--accent-blue)', background: 'rgba(59, 130, 246, 0.1)'}}>
                <p style={{fontSize: '0.8rem', color: '#e2e8f0'}}>
                  <strong>System Note:</strong> The feedback loop has updated the global strategy prompt cache to use shorter sentences next run.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
