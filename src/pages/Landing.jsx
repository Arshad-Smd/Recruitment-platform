import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, UserPlus } from 'lucide-react';

export default function Landing() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-panel p-6" style={{ maxWidth: 800, width: '100%', textAlign: 'center' }}>
        <h1 className="text-2xl font-bold mb-2">Agentic Recruitment Workflow Engine</h1>
        <p className="text-muted mb-8">Select your portal to continue</p>
        
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center' }}>
          <Link to="/hr" className="glass-panel" style={{ flex: 1, padding: 40, textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'all 0.2s', border: '1px solid var(--border-color)' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: 20, borderRadius: '50%', marginBottom: 20 }}>
              <Briefcase size={48} color="var(--accent-primary)" />
            </div>
            <h2 className="text-xl font-bold color-primary mb-2">HR Portal</h2>
            <p className="text-sm text-muted">Manage requisitions, view AI insights, and track candidate pipelines.</p>
          </Link>
          
          <Link to="/candidate/jobs" className="glass-panel" style={{ flex: 1, padding: 40, textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'all 0.2s', border: '1px solid var(--border-color)' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: 20, borderRadius: '50%', marginBottom: 20 }}>
              <UserPlus size={48} color="var(--success)" />
            </div>
            <h2 className="text-xl font-bold color-primary mb-2">Candidate Portal</h2>
            <p className="text-sm text-muted">View open roles and submit your resume for AI evaluation.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
