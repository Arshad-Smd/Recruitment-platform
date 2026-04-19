import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Users, Settings, PlusCircle } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import JobsList from './pages/JobsList';
import JobDetail from './pages/JobDetail';
import CreateJob from './pages/CreateJob';
import Apply from './pages/Apply';
import Landing from './pages/Landing';
import CandidateJobsList from './pages/CandidateJobsList';

function Sidebar() {
  const location = useLocation();
  
  const navItems = [
    { path: '/hr', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/hr/jobs', label: 'Requisitions', icon: Briefcase },
    { path: '/hr/candidates', label: 'Talent Pool', icon: Users },
    { path: '/hr/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="sidebar">
      <div className="p-6 border-b" style={{ borderColor: 'var(--border-color)' }}>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <div style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--accent-primary)' }}></div>
          Agentic ATS
        </h1>
      </div>
      
      <div className="p-4">
        <Link to="/hr/jobs/create" className="btn btn-primary" style={{ width: '100%', marginBottom: 20 }}>
          <PlusCircle size={18} />
          New Requisition
        </Link>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (location.pathname.startsWith('/hr/jobs') && item.path === '/hr/jobs');
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 16px',
                  borderRadius: 6,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--bg-panel-hover)' : 'transparent',
                  textDecoration: 'none',
                  fontWeight: isActive ? 500 : 400,
                  transition: 'all 0.2s'
                }}
              >
                <Icon size={18} color={isActive ? 'var(--accent-primary)' : 'currentColor'} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

function HrLayout({ children }) {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        {children}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        
        {/* HR Portal */}
        <Route path="/hr" element={<HrLayout><Dashboard /></HrLayout>} />
        <Route path="/hr/jobs" element={<HrLayout><JobsList /></HrLayout>} />
        <Route path="/hr/jobs/create" element={<HrLayout><CreateJob /></HrLayout>} />
        <Route path="/hr/jobs/:id" element={<HrLayout><JobDetail /></HrLayout>} />
        <Route path="/hr/candidates" element={<HrLayout><div className="p-6">Talent Pool (Coming Soon)</div></HrLayout>} />
        <Route path="/hr/settings" element={<HrLayout><div className="p-6">Settings (Coming Soon)</div></HrLayout>} />
        
        {/* Candidate Portal */}
        <Route path="/candidate/jobs" element={<CandidateJobsList />} />
        <Route path="/candidate/apply/:jobId" element={<Apply />} />
      </Routes>
    </Router>
  );
}

export default App;
