import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search, Filter } from 'lucide-react';
import { format } from 'date-fns';
import api from '../api';

export default function JobsList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get('/jobs');
        setJobs(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <>
      <div className="topbar justify-between">
        <h2 className="text-xl font-bold">Job Requisitions</h2>
        <Link to="/hr/jobs/create" className="btn btn-primary text-sm">
          <PlusCircle size={16} /> New Job
        </Link>
      </div>
      
      <div className="p-6">
        <div className="glass-panel p-6">
          <div className="flex gap-4 mb-6">
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: 12, top: 11, color: 'var(--text-muted)' }} />
              <input type="text" className="form-control" placeholder="Search by title or ID..." style={{ paddingLeft: 40 }} />
            </div>
            <button className="btn btn-outline">
              <Filter size={16} /> Filters
            </button>
          </div>

          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Req ID</th>
                  <th>Job Title</th>
                  <th>Experience</th>
                  <th>Key Skills</th>
                  <th>Status</th>
                  <th>Created Date</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="text-center">Loading requisitions...</td></tr>
                ) : jobs.length === 0 ? (
                  <tr><td colSpan="6" className="text-center text-muted">No requisitions found.</td></tr>
                ) : jobs.map(job => (
                  <tr key={job.id} onClick={() => window.location.href = `/hr/jobs/${job.id}`}>
                    <td className="text-muted">#{job.id.toString().padStart(4, '0')}</td>
                    <td className="font-semibold">{job.title}</td>
                    <td>{job.experience_range}</td>
                    <td>
                      <div className="flex gap-2">
                        {job.required_skills?.slice(0, 2).map(skill => (
                          <span key={skill} className="badge" style={{ background: 'var(--bg-panel-hover)', fontSize: '0.7rem' }}>{skill}</span>
                        ))}
                        {job.required_skills?.length > 2 && <span className="text-xs text-muted">+{job.required_skills.length - 2}</span>}
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${job.status === 'open' ? 'badge-green' : 'badge-red'}`}>
                        {job.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="text-muted">{format(new Date(job.created_at), 'MMM dd, yyyy')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
