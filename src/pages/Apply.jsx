import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FileText, Bot } from 'lucide-react';
import api from '../api';

export default function Apply() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${jobId}`);
        setJob(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (jobId) fetchJob();
  }, [jobId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await api.post('/candidates/apply', {
        name,
        email,
        job_id: parseInt(jobId),
        resume_text: resumeText
      });
      setResult(res.data);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert('Failed to submit application. Make sure the backend is running and GEMINI_API_KEY is valid.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-dark)' }}>
        <div className="glass-panel p-6" style={{ maxWidth: 500, textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: 16, borderRadius: '50%' }}>
              <Bot size={48} color="var(--success)" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-4">Application Processed by AI!</h2>
          <p className="text-muted mb-4">Our Intelligence Agents have reviewed your resume instantly.</p>
          
          <div className="mb-6 p-4" style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 8, textAlign: 'left' }}>
            <p><strong>AI Match Score:</strong> <span className={result?.score >= 75 ? 'text-green-400' : 'text-yellow-400'}>{result?.score?.toFixed(1)}/100</span></p>
            <p><strong>Assigned Stage:</strong> <span style={{ textTransform: 'capitalize' }}>{result?.stage}</span></p>
          </div>
          
          <button className="btn btn-outline" onClick={() => navigate('/candidate/jobs')}>Back to Open Roles</button>
        </div>
      </div>
    );
  }

  if (!job) return <div className="p-6 text-center text-muted">Loading job details...</div>;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', padding: '40px 20px' }}>
      <div className="glass-panel" style={{ maxWidth: 600, margin: '0 auto', overflow: 'hidden' }}>
        <div style={{ background: 'var(--bg-panel)', padding: '30px 40px', borderBottom: '1px solid var(--border-color)' }}>
          <h1 className="text-2xl font-bold mb-2">Apply for {job.title}</h1>
          <p className="text-muted">Agentic ATS Candidate Portal</p>
        </div>
        
        <form onSubmit={handleSubmit} style={{ padding: '40px' }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          
          <div className="form-group mt-4">
            <label className="form-label flex items-center gap-2"><FileText size={16}/> Resume Text</label>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
              Please paste your resume text. The agent will parse your skills and experience to match against the job requirements.
            </div>
            <textarea 
              className="form-control" 
              value={resumeText} 
              onChange={e => setResumeText(e.target.value)}
              style={{ height: 200 }}
              placeholder="Paste resume content here..."
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 20, padding: 12 }} disabled={loading}>
            {loading ? 'Submitting to AI Agents...' : 'Submit Application'}
          </button>
        </form>
      </div>
    </div>
  );
}
