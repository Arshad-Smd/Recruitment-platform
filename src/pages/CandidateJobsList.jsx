import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import { format } from 'date-fns';
import api from '../api';

export default function CandidateJobsList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get('/jobs');
        setJobs(res.data.filter(j => j.status === 'open'));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', padding: '40px 20px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <h1 className="text-2xl font-bold mb-6">Open Roles</h1>
        {loading ? (
          <p>Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <div className="glass-panel p-6 text-center text-muted">No open roles currently.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {jobs.map(job => (
              <div key={job.id} className="glass-panel p-6 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                  <div className="flex gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1"><Briefcase size={14}/> {job.experience_range}</span>
                    <span>Posted: {format(new Date(job.created_at), 'MMM dd, yyyy')}</span>
                  </div>
                </div>
                <Link to={`/candidate/apply/${job.id}`} className="btn btn-primary">Apply Now</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
