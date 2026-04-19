import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Bot, UserPlus } from 'lucide-react';
import api from '../api';

export default function JobDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('pipeline');
  const [job, setJob] = useState(null);
  const [candidates, setCandidates] = useState({
    applied: [],
    screened: [],
    shortlisted: [],
    interview: [],
    rejected: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const [jobRes, candidatesRes] = await Promise.all([
          api.get(`/jobs/${id}`),
          api.get(`/jobs/${id}/candidates`)
        ]);
        
        setJob(jobRes.data);
        
        // Group candidates by stage
        const grouped = {
          applied: [], screened: [], shortlisted: [], interview: [], rejected: []
        };
        candidatesRes.data.forEach(c => {
          if (grouped[c.stage]) {
            grouped[c.stage].push(c);
          } else {
            grouped[c.stage] = [c];
          }
        });
        setCandidates(grouped);
      } catch (error) {
        console.error("Error fetching job details", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchJobDetails();
  }, [id]);

  if (loading) return <div className="p-6">Loading job data...</div>;
  if (!job) return <div className="p-6">Job not found.</div>;

  return (
    <>
      <div className="topbar justify-between">
        <div>
          <div className="text-xs text-muted mb-1">REQ-{id.padStart(4, '0')}</div>
          <h2 className="text-xl font-bold flex items-center gap-3">
            {job.title}
            <span className={`badge ${job.status === 'open' ? 'badge-green' : 'badge-red'} text-xs`}>{job.status.toUpperCase()}</span>
          </h2>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline" onClick={() => window.open(`/candidate/apply/${id}`, '_blank')}><UserPlus size={16}/> Candidate Portal Link</button>
        </div>
      </div>
      
      <div className="px-6 pt-4 border-b" style={{ borderColor: 'var(--border-color)', display: 'flex', gap: 24 }}>
        <button 
          onClick={() => setActiveTab('details')}
          style={{ paddingBottom: 16, background: 'transparent', border: 'none', color: activeTab === 'details' ? 'var(--accent-primary)' : 'var(--text-secondary)', fontWeight: 500, borderBottom: activeTab === 'details' ? '2px solid var(--accent-primary)' : '2px solid transparent', cursor: 'pointer' }}>
          Requisition Details
        </button>
        <button 
          onClick={() => setActiveTab('pipeline')}
          style={{ paddingBottom: 16, background: 'transparent', border: 'none', color: activeTab === 'pipeline' ? 'var(--accent-primary)' : 'var(--text-secondary)', fontWeight: 500, borderBottom: activeTab === 'pipeline' ? '2px solid var(--accent-primary)' : '2px solid transparent', cursor: 'pointer' }}>
          Candidate Pipeline
        </button>
      </div>

      <div className="p-6">
        {activeTab === 'pipeline' ? (
          <div className="kanban-board">
            {['applied', 'screened', 'shortlisted', 'interview', 'rejected'].map((stage) => (
              <div key={stage} className="kanban-column">
                <div className="kanban-header">
                  <span style={{ textTransform: 'uppercase', fontSize: 13, letterSpacing: 1 }}>{stage}</span>
                  <span className="badge" style={{ background: 'var(--bg-dark)' }}>{candidates[stage]?.length || 0}</span>
                </div>
                <div className="kanban-cards">
                  {candidates[stage]?.map(c => (
                    <div key={c.candidate_id} className="kanban-card">
                      <div className="font-bold mb-2">{c.name}</div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted">ID: {c.candidate_id}</span>
                        {c.score != null && (
                          <span className={`font-semibold ${c.score >= 75 ? 'text-green-400' : c.score >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                            {c.score.toFixed(1)}/100 Match
                          </span>
                        )}
                      </div>
                      {c.decision_reason && (
                         <div className="text-xs text-muted mt-2 border-t pt-2" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                           <Bot size={12} style={{ display: 'inline', marginRight: 4 }} />
                           {c.decision_reason}
                         </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel p-6">
            <h3 className="font-bold mb-4">Extracted Requirements</h3>
            <div className="mb-6">
               <h4 className="text-sm text-muted mb-2 uppercase">Required Skills</h4>
               <div className="flex flex-wrap gap-2">
                 {job.required_skills?.map(skill => (
                    <span key={skill} className="badge badge-blue">{skill}</span>
                 ))}
               </div>
            </div>
            <div className="mb-6">
               <h4 className="text-sm text-muted mb-2 uppercase">Optional Skills</h4>
               <div className="flex flex-wrap gap-2">
                 {job.optional_skills?.map(skill => (
                    <span key={skill} className="badge badge-yellow">{skill}</span>
                 ))}
               </div>
            </div>
            <p className="text-muted">Experience: {job.experience_range}</p>
          </div>
        )}
      </div>
    </>
  );
}
