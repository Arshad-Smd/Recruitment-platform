import React from 'react';
import { Briefcase, Users, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

function StatCard({ title, value, icon: Icon, colorClass }) {
  return (
    <div className="glass-panel p-6">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-muted text-sm font-semibold mb-1 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-bold">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${colorClass}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <>
      <div className="topbar">
        <h2 className="text-xl font-bold">Dashboard Overview</h2>
      </div>
      
      <div className="p-6">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '32px' }}>
          <StatCard title="Open Requisitions" value="12" icon={Briefcase} colorClass="badge-blue" />
          <StatCard title="Total Candidates" value="1,248" icon={Users} colorClass="badge-green" />
          <StatCard title="Interviews This Week" value="34" icon={Clock} colorClass="badge-yellow" />
          <StatCard title="Hired (YTD)" value="89" icon={CheckCircle} colorClass="badge-red" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold">Recent Activity</h3>
              <Link to="/jobs" className="text-sm" style={{ color: 'var(--accent-primary)' }}>View All</Link>
            </div>
            <div className="data-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Role</th>
                    <th>Stage</th>
                    <th>AI Match Score</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Alice Johnson</td>
                    <td>Senior Frontend Engineer</td>
                    <td><span className="badge badge-yellow">Shortlisted</span></td>
                    <td className="font-semibold text-green-400">92/100</td>
                  </tr>
                  <tr>
                    <td>Bob Smith</td>
                    <td>Backend Developer</td>
                    <td><span className="badge badge-blue">Screened</span></td>
                    <td className="font-semibold text-yellow-400">78/100</td>
                  </tr>
                  <tr>
                    <td>Carol White</td>
                    <td>Product Manager</td>
                    <td><span className="badge badge-green">Interview</span></td>
                    <td className="font-semibold text-green-400">88/100</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="glass-panel p-6">
            <h3 className="font-bold mb-4">Agent Insights</h3>
            <div className="flex" style={{ flexDirection: 'column', gap: 16 }}>
              <div style={{ padding: 16, background: 'rgba(59, 130, 246, 0.05)', borderLeft: '3px solid var(--accent-primary)', borderRadius: '0 8px 8px 0' }}>
                <p className="text-sm">The <strong>Job Intelligence Agent</strong> parsed 3 new descriptions today, extracting 15 unique required skills.</p>
              </div>
              <div style={{ padding: 16, background: 'rgba(16, 185, 129, 0.05)', borderLeft: '3px solid var(--success)', borderRadius: '0 8px 8px 0' }}>
                <p className="text-sm"><strong>Matching Agent</strong> found 5 highly qualified candidates for the Senior Frontend Engineer role in your existing Talent Pool.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
