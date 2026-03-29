// src/usePipelineSimulation.js
import { useState, useRef, useCallback } from 'react';

const AGENTS = [
  { id: 'content', name: 'Content Agent', icon: '🧠' },
  { id: 'compliance', name: 'Compliance Agent', icon: '⚖️' },
  { id: 'localization', name: 'Localization Agent', icon: '🌍' },
  { id: 'distribution', name: 'Distribution Agent', icon: '🚀' },
  { id: 'analytics', name: 'Analytics Agent', icon: '📊' },
  { id: 'strategy', name: 'Strategy Agent', icon: '🔁' }
];

export function usePipelineSimulation() {
  const [pipelineState, setPipelineState] = useState({
    activeAgentIndex: -1,
    statuses: {},
    outputs: {},
    waitingApproval: false,
    isRunning: false,
    isComplete: false,
    finalSynthesis: null
  });
  
  const [logs, setLogs] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const timerRef = useRef(null);

  const addLog = useCallback((msg) => {
    setLogs(prev => [...prev, { id: Date.now() + Math.random(), time: new Date().toLocaleTimeString([], { hour12: false }), msg }]);
  }, []);

  const updateAgentState = useCallback((agentId, status, output = null) => {
    setPipelineState(prev => ({
      ...prev,
      statuses: { ...prev.statuses, [agentId]: status },
      ...(output ? { outputs: { ...prev.outputs, [agentId]: output } } : {})
    }));
  }, []);

  function processStrategyAgent() {
    setTimeout(() => addLog('🔁 Strategy Agent: Analyzing pipeline footprint array for future feedback loop...'), 500);
    timerRef.current = setTimeout(() => {
      addLog('🔁 Strategy Agent: Feedback loop captured. Recommendation synthesized.');
      updateAgentState('strategy', 'done', 'Recommendation: "Use shorter sentences for technical specifications to boost readability score next time."');
      setPipelineState(prev => ({ 
        ...prev, 
        isComplete: true, 
        isRunning: false, 
        activeAgentIndex: -1,
        finalSynthesis: "Fully processed, compliant, localized, and scheduled for distribution with analytics tagging enabled." 
      }));
      addLog('✅ Full AI Pipeline execution complete.');
      setMetrics({
        timeSaved: '90%',
        complianceAutomated: '100%',
        speed: 'Real-time via AI routing'
      });
    }, 2000);
  }

  function processAnalyticsAgent() {
    setTimeout(() => addLog('📊 Analytics Agent: Simulating immediate engagement trajectories...'), 500);
    timerRef.current = setTimeout(() => {
      addLog('📊 Analytics Agent: Projected CTR: 4.8%. Engagement score: High.');
      updateAgentState('analytics', 'done', 'Est. Reach: 24k | CTR: 4.8% | Performance: High');
      setPipelineState(prev => ({ ...prev, activeAgentIndex: 5 }));
      updateAgentState('strategy', 'active');
      processStrategyAgent();
    }, 1500);
  }

  function processDistributionAgent() {
    setTimeout(() => addLog('🚀 Distribution Agent: Routing content to target channels...'), 500);
    timerRef.current = setTimeout(() => {
      addLog('🚀 Distribution Agent: Published to LinkedIn, Twitter, and Email batch queues.');
      updateAgentState('distribution', 'done', 'Success! Published to 3 target channels routing queues.');
      setPipelineState(prev => ({ ...prev, activeAgentIndex: 4 }));
      updateAgentState('analytics', 'active');
      processAnalyticsAgent();
    }, 1500);
  }

  function processLocalizationAgent() {
    setTimeout(() => addLog('🌍 Localization Agent: Initiating translation parallel processing...'), 500);
    timerRef.current = setTimeout(() => {
      addLog('🌍 Localization Agent: Successfully generated translated versions.');
      updateAgentState('localization', 'done', 'Output: English (Refined SEO-optimized), Hindi (Basic Translation)');
      setPipelineState(prev => ({ ...prev, activeAgentIndex: 3 }));
      updateAgentState('distribution', 'active');
      processDistributionAgent();
    }, 1500);
  }

  function processComplianceAgent() {
    setTimeout(() => addLog('⚖️ Compliance Agent: Checking for unverified claims and tone...'), 500);
    timerRef.current = setTimeout(() => {
      addLog('⚠️ Compliance Agent: Detected over-promotional tone and potentially unverified superlatives.');
      updateAgentState('compliance', 'warning', 'Issues found: Adjusted absolute claims ("fastest", "best") to tempered versions. Policy citation: "Avoid unverifiable superlatives."');
      setPipelineState(prev => ({ ...prev, waitingApproval: true, isRunning: false }));
      addLog('System Paused: Human approval required for compliance adjustments.');
    }, 2000);
  }

  const startSimulation = (inputText) => {
    if (!inputText.trim()) {
      addLog('Error: Please provide input text first.');
      return;
    }
    setLogs([]);
    setMetrics(null);
    setPipelineState({
      activeAgentIndex: 0,
      statuses: { content: 'active' },
      outputs: {},
      waitingApproval: false,
      isRunning: true,
      isComplete: false,
      finalSynthesis: null
    });
    addLog('System initialized. Starting multi-agent pipeline...');
    const draftText = `Draft synthesized from core input highlighting key benefits...`;
    
    setTimeout(() => {
      addLog('🧠 Content Agent: Analyzing input structure and context...');
      timerRef.current = setTimeout(() => {
        addLog('🧠 Content Agent: Generating optimized blog/social post draft.');
        updateAgentState('content', 'done', `Drafted from input: "${draftText}"`);
        setPipelineState(prev => ({ ...prev, activeAgentIndex: 1, statuses: { ...prev.statuses, compliance: 'active' } }));
        processComplianceAgent();
      }, 1500);
    }, 500);
  };

  const handleApprove = () => {
    addLog('Human Operator: Approved compliance changes.');
    setPipelineState(prev => ({ ...prev, waitingApproval: false, isRunning: true, statuses: { ...prev.statuses, compliance: 'done' }, activeAgentIndex: 2 }));
    updateAgentState('localization', 'active');
    processLocalizationAgent();
  };

  const handleReject = () => {
    addLog('Human Operator: Rejected compliance changes. Pipeline halted.');
    setPipelineState(prev => ({ ...prev, waitingApproval: false, isRunning: false }));
  };

  return {
    agents: AGENTS,
    pipelineState,
    logs,
    metrics,
    startSimulation,
    handleApprove,
    handleReject
  };
}
