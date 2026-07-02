import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, User, Stethoscope, MessageSquare, Brain,
  FileText, Pill, BarChart3, Mic, AlertTriangle, UserCog,
  Shield, Settings, LogOut, Bell, Search, Menu, X,
  Activity, Heart, FlaskConical
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navSections = [
  {
    title: 'Overview',
    items: [
      { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: '#3b82f6' },
      { path: '/profile', icon: User, label: 'My Profile', color: '#06b6d4' },
    ]
  },
  {
    title: 'AI Tools',
    items: [
      { path: '/symptom-checker', icon: Stethoscope, label: 'Symptom Analyzer', color: '#10b981' },
      { path: '/chatbot', icon: MessageSquare, label: 'AI Chatbot', color: '#8b5cf6' },
      { path: '/medicine-ai', icon: FlaskConical, label: 'Medicine AI', color: '#ec4899' },
      { path: '/disease-prediction', icon: Brain, label: 'Disease Prediction', color: '#f59e0b' },
      { path: '/report-analyzer', icon: FileText, label: 'Report Analyzer', color: '#a78bfa' },
    ]
  },
  {
    title: 'Health',
    items: [
      { path: '/medicines', icon: Pill, label: 'Medicines', color: '#06b6d4' },
      { path: '/analytics', icon: BarChart3, label: 'Health Analytics', color: '#3b82f6' },
      { path: '/voice-assistant', icon: Mic, label: 'Voice Assistant', color: '#10b981' },
      { path: '/emergency', icon: AlertTriangle, label: 'Emergency', color: '#ef4444', badge: 'SOS' },
    ]
  },
  {
    title: 'Panels',
    items: [
      { path: '/doctor', icon: UserCog, label: 'Doctor Panel', color: '#8b5cf6' },
      { path: '/admin', icon: Shield, label: 'Admin Dashboard', color: '#f59e0b' },
    ]
  },
];

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Close sidebar on route change (mobile)
  useEffect(() => { setSidebarOpen(false); }, [location.pathname]);

  const currentPage = navSections.flatMap(s => s.items).find(i => location.pathname.startsWith(i.path))?.label || 'MedAI';

  // Real user ka avatar - photo hai toh photo, warna initials
  const avatarContent = user?.photo ? (
    <img
      src={user.photo}
      alt={user.name}
      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
    />
  ) : (
    user?.avatar || '?'
  );

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="app-layout">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99, backdropFilter: 'blur(4px)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`app-sidebar${sidebarOpen ? ' open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Heart size={20} color="white" />
          </div>
          <div>
            <div className="sidebar-logo-text">
              MedAI
              <span className="sidebar-logo-sub">Healthcare Platform</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        {navSections.map((section) => (
          <div key={section.title} className="sidebar-section">
            <div className="sidebar-section-title">{section.title}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `sidebar-nav-item${isActive ? ' active' : ''}`}
              >
                <item.icon
                  size={18}
                  className="sidebar-nav-icon"
                  style={{ color: location.pathname.startsWith(item.path) ? item.color : 'inherit' }}
                />
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge && (
                  <span className="sidebar-nav-badge" style={{ background: '#ef4444' }}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}

        {/* Footer */}
        <div className="sidebar-footer">
          <NavLink to="/settings" className="sidebar-nav-item" style={{ marginBottom: '0.5rem' }}>
            <Settings size={18} />
            <span>Settings</span>
          </NavLink>
          {/* Real Logout */}
          <button
            onClick={handleLogout}
            className="sidebar-nav-item"
            style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
          <div className="divider" />
          {/* Real user info */}
          <div className="sidebar-user">
            <div className="sidebar-user-avatar" style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {avatarContent}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div className="sidebar-user-name" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.name || 'User'}
              </div>
              <div className="sidebar-user-role" style={{ textTransform: 'capitalize' }}>
                {user?.role || 'patient'}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="app-main">
        {/* Topbar */}
        <header className="app-topbar">
          <div className="flex items-center gap-3">
            <button
              className="topbar-icon-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ display: 'none' }}
              id="sidebar-toggle"
            >
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <style>{`@media (max-width: 1024px) { #sidebar-toggle { display: flex !important; } }`}</style>
            <div className="topbar-title">{currentPage}</div>
          </div>

          <div className="topbar-actions">
            <div className="topbar-search">
              <Search size={15} color="var(--color-text-muted)" />
              <input
                type="text"
                placeholder="Search anything..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>

            <div style={{ position: 'relative' }}>
              <button className="topbar-icon-btn" onClick={() => setNotifOpen(!notifOpen)}>
                <Bell size={17} />
                <span className="topbar-notif-dot" />
              </button>
              {notifOpen && (
                <div style={{
                  position: 'absolute', top: '45px', right: 0,
                  background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)', padding: '1rem', width: '280px',
                  boxShadow: 'var(--shadow-card)', zIndex: 200, animation: 'scaleIn 0.2s ease'
                }}>
                  <div style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.9rem' }}>Notifications</div>
                  {[
                    { text: 'Your blood sugar reading is above normal', time: '2 min ago', color: '#ef4444' },
                    { text: 'Report analysis complete', time: '1 hr ago', color: '#10b981' },
                    { text: 'Medicine reminder: Metformin', time: '3 hr ago', color: '#3b82f6' },
                    { text: 'Dr. Sharma reviewed your report', time: '5 hr ago', color: '#8b5cf6' },
                  ].map((n, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.75rem', padding: '0.5rem 0', borderBottom: i < 3 ? '1px solid var(--color-border)' : 'none', cursor: 'pointer' }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: n.color, marginTop: 6, flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-primary)' }}>{n.text}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginTop: 2 }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Real user avatar in topbar */}
            <div
              className="sidebar-user-avatar"
              style={{ cursor: 'pointer', flexShrink: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              onClick={() => navigate('/profile')}
              title={user?.name}
            >
              {avatarContent}
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="app-content">
          {children}
        </div>
      </main>
    </div>
  );
}
