import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area
} from 'recharts';
import { Users, Brain, Activity, Shield, TrendingUp, Download } from 'lucide-react';
import { adminStats } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.8rem' }}>
        <div style={{ color: 'var(--color-text-muted)', marginBottom: 4 }}>{label}</div>
        {payload.map((p, i) => <div key={i} style={{ color: p.color, fontWeight: 700 }}>{p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</div>)}
      </div>
    );
  }
  return null;
};

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthlyData = adminStats.monthlyUsers.map((u, i) => ({ month: months[i], users: u }));

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const topStats = [
    { label: 'Total Users', value: adminStats.totalUsers.toLocaleString(), icon: Users, color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', change: '+12.4%' },
    { label: 'Active Today', value: adminStats.activeToday.toLocaleString(), icon: Activity, color: '#10b981', bg: 'rgba(16,185,129,0.1)', change: '+5.2%' },
    { label: 'AI Consultations', value: adminStats.totalConsultations.toLocaleString(), icon: Brain, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', change: '+23.1%' },
    { label: 'Platform Uptime', value: '99.98%', icon: Shield, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', change: '+0.02%' },
  ];

  return (
    <div className="animate-fadeIn">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Platform-wide analytics and performance metrics</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary btn-sm" id="export-admin"><Download size={14} /> Export Report</button>
          <div style={{ padding: '0.5rem 1rem', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 20, fontSize: '0.8rem', color: '#10b981', fontWeight: 700 }}>
            🔴 Live
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        {topStats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-icon" style={{ background: s.bg }}>
              <s.icon size={22} color={s.color} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>{s.label}</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'Outfit', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: 600 }}>↑ {s.change} this month</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: '1.5rem' }}>
        {['overview', 'diseases', 'ai-usage'].map(tab => (
          <button key={tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)} id={`admin-tab-${tab}`}>
            {tab === 'ai-usage' ? 'AI Usage' : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* User Growth */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1rem' }}>User Growth – 2026</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: 0 }}>Total registered users per month</p>
              </div>
              <span className="badge badge-success"><TrendingUp size={11} /> +67% YoY</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyData} style={{ fill: 'url(#usersGrad)' }}>
                <defs>
                  <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} dot={false} fill="url(#usersGrad)" name="Users" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Hospital Metrics */}
          <div className="grid-3">
            {[
              { label: 'Avg Response Time', value: '2.3 min', sub: 'AI analysis', color: '#10b981' },
              { label: 'Diagnosis Accuracy', value: '91.4%', sub: 'ML model score', color: '#3b82f6' },
              { label: 'Patient Satisfaction', value: '4.8/5', sub: '2,341 reviews', color: '#f59e0b' },
              { label: 'Reports Analyzed', value: '8,432', sub: 'This month', color: '#8b5cf6' },
              { label: 'Medicines Searched', value: '23.1k', sub: 'This month', color: '#06b6d4' },
              { label: 'Emergency Alerts', value: '47', sub: 'This month', color: '#ef4444' },
            ].map(m => (
              <div key={m.label} style={{ padding: '1.25rem', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 14, textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Outfit', color: m.color }}>{m.value}</div>
                <div style={{ fontWeight: 700, fontSize: '0.875rem', marginTop: '0.25rem' }}>{m.label}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'diseases' && (
        <div className="grid-2">
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>Disease Distribution</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={adminStats.diseaseBreakdown} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={55} paddingAngle={3}>
                  {adminStats.diseaseBreakdown.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [v.toLocaleString(), 'Patients']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>Disease Statistics</h3>
            {adminStats.diseaseBreakdown.map(d => (
              <div key={d.name} style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.375rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: d.color }} />
                    <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{d.name}</span>
                  </div>
                  <span style={{ fontSize: '0.875rem', fontWeight: 800, fontFamily: 'Outfit', color: d.color }}>{d.count.toLocaleString()}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(d.count / adminStats.diseaseBreakdown[0].count) * 100}%`, background: d.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'ai-usage' && (
        <div>
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>AI Module Usage</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={adminStats.aiUsage} barSize={36} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={true} vertical={false} />
                <XAxis dataKey="module" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="uses" radius={[6, 6, 0, 0]} name="Total Uses">
                  {adminStats.aiUsage.map((_, i) => (
                    <Cell key={i} fill={['#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4'][i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
