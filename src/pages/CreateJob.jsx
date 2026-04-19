import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot } from 'lucide-react';
import api from '../api';

export default function CreateJob() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/jobs/create', { title, description });
      navigate(`/hr/jobs/${res.data.id}`);
    } catch (error) {
      console.error(error);
      alert('Error creating job. Ensure backend is running and GEMINI_API_KEY is set.');
      setLoading(false);
    }
  };

  return (
    <>
      <div className="topbar">
        <h2 className="text-xl font-bold">Create New Requisition</h2>
      </div>
      
      <div className="p-6">
        <div className="glass-panel p-6" style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: 16, marginBottom: 24, padding: 16, background: 'rgba(59, 130, 246, 0.1)', borderRadius: 8, border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            <Bot size={24} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
            <div>
              <h4 className="font-bold mb-1" style={{ color: 'var(--accent-primary)' }}>Job Intelligence Agent</h4>
              <p className="text-sm text-muted">Paste your raw job description below. The agent will automatically extract required skills, optional skills, and experience range to standardize the requisition.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Job Title</label>
              <input 
                type="text" 
                className="form-control" 
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Senior Machine Learning Engineer" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Job Description</label>
              <textarea 
                className="form-control" 
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Paste the full job description here..." 
                style={{ height: 300 }}
                required 
              />
            </div>
            
            <div className="flex justify-between items-center mt-4">
              <button type="button" className="btn btn-outline" onClick={() => navigate('/hr/jobs')}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Agent Parsing...' : 'Create Requisition'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
