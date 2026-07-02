import React, { useState } from 'react';
import {
  Activity, Heart, Droplets, Thermometer, Wind, Weight,
  TrendingUp, TrendingDown, AlertCircle, Calendar, Plus,
  Brain, Stethoscope, FileText, Pill, BarChart3, User
} from 'lucide-react';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { mockVitals, mockHealthScore, mockReports, mockDoctors } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.8rem' }}>
        <div style={{ color: 'var(--color-text-muted)', marginBottom: 4 }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, fontWeight: 700 }}>{p.name}: {p.value}</div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user } = useAuth();
  const displayName = user?.name || 'User';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  const [timeRange, setTimeRange] = useState('week');
  const bmi = mockVitals.bmi;
  const bmiCategory = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
  const bmiColor = bmi < 18.5 ? '#f59e0b' : bmi < 25 ? '#10b981' : bmi < 30 ? '#f59e0b' : '#ef4444';

  const radarData = Object.entries(mockHealthScore.categories).map(([key, value]) => ({
    subject: key.charAt(0).toUpperCase() + key.slice(1),
    score: value,
  }));

  const quickStats = [
    { label: 'Heart Rate', value: `${mockVitals.heartRate}`, unit: 'bpm', icon: Heart, color: '#ef4444', bg: 'rgba(239,68,68,0.1)', trend: '+2', good: true },
    { label: 'Blood Pressure', value: `${mockVitals.bpReadings.at(-1).systolic}/${mockVitals.bpReadings.at(-1).diastolic}`, unit: 'mmHg', icon: Activity, color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', trend: '-5', good: true },
    { label: 'Blood Sugar', value: `${mockVitals.sugarReadings.at(-1).fasting}`, unit: 'mg/dL', icon: Droplets, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', trend: '+12', good: false },
    { label: 'Oxygen Level', value: `${mockVitals.oxygenLevel}`, unit: '%', icon: Wind, color: '#10b981', bg: 'rgba(16,185,129,0.1)', trend: '+0.5', good: true },
    { label: 'Temperature', value: `${mockVitals.temperature}`, unit: '°F', icon: Thermometer, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', trend: '0', good: true },
    { label: 'BMI', value: `${bmi}`, unit: bmiCategory, icon: Weight, color: bmiColor, bg: `${bmiColor}20`, trend: '-0.2', good: bmi < 25 },
  ];

  const quickActions = [
    { icon: Stethoscope, label: 'Check Symptoms', path: '/symptom-checker', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    { icon: Brain, label: 'Predict Disease', path: '/disease-prediction', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
    { icon: FileText, label: 'Analyze Report', path: '/report-analyzer', color: '#ec4899', bg: 'rgba(236,72,153,0.1)' },
    { icon: Pill, label: 'Find Medicine', path: '/medicines', color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
  ];

  return (
    <div className="animate-fadeIn">
      {/* Greeting */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.875rem', marginBottom: '0.25rem' }}>
              {greeting}, {displayName.split(' ')[0].charAt(0).toUpperCase() + displayName.split(' ')[0].slice(1)} 👋
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Here's your health summary for today,{' '}
              <span style={{ color: 'var(--color-text-secondary)' }}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
            </p>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1.25rem',
            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
            borderRadius: 12
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', animation: 'pulse 1.5s infinite' }} />
            <span style={{ fontSize: '0.875rem', color: '#10b981', fontWeight: 600 }}>Health Score: {mockHealthScore.overall}/100</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid-3" style={{ marginBottom: '1.5rem', gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {quickStats.map((stat, i) => (
          <div key={stat.label} className="stat-card animate-fadeIn" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="stat-card-icon" style={{ background: stat.bg }}>
              <stat.icon size={22} color={stat.color} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 500, marginBottom: 2 }}>{stat.label}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.375rem' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Outfit', color: stat.color }}>{stat.value}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>{stat.unit}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: 2 }}>
                {stat.good ? <TrendingDown size={12} color="#10b981" /> : <TrendingUp size={12} color="#ef4444" />}
                <span style={{ fontSize: '0.7rem', color: stat.good ? '#10b981' : '#ef4444', fontWeight: 600 }}>{stat.trend} today</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        {/* BP Chart */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Blood Pressure Trend</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Last 7 days (mmHg)</p>
            </div>
            <span className="badge badge-warning">Elevated</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={mockVitals.bpReadings}>
              <defs>
                <linearGradient id="systolicGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tickFormatter={d => d.slice(5)} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[70, 160]} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="systolic" stroke="#3b82f6" fill="url(#systolicGrad)" strokeWidth={2} dot={false} name="Systolic" />
              <Line type="monotone" dataKey="diastolic" stroke="#06b6d4" strokeWidth={2} dot={false} name="Diastolic" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Sugar Chart */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Blood Sugar Trend</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Last 7 days (mg/dL)</p>
            </div>
            <span className="badge badge-danger">Above Normal</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={mockVitals.sugarReadings}>
              <defs>
                <linearGradient id="fastingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tickFormatter={d => d.slice(5)} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[80, 220]} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="fasting" stroke="#f59e0b" fill="url(#fastingGrad)" strokeWidth={2} dot={false} name="Fasting" />
              <Line type="monotone" dataKey="postMeal" stroke="#ec4899" strokeWidth={2} dot={false} name="Post-Meal" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        {/* Health Radar */}
        <div className="card">
          <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Health Overview</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>Across 5 health dimensions</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Health" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Quick Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {quickActions.map(({ icon: Icon, label, path, color, bg }) => (
              <a key={label} href={path} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: '0.5rem', padding: '1.25rem', background: bg, border: `1px solid ${color}30`,
                borderRadius: 12, cursor: 'pointer', transition: 'all 0.2s ease', textDecoration: 'none',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${color}20`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              >
                <Icon size={26} color={color} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-primary)', textAlign: 'center' }}>{label}</span>
              </a>
            ))}
          </div>

          {/* Alerts */}
          <div style={{ marginTop: '1rem', padding: '0.875rem', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <AlertCircle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#ef4444', marginBottom: '0.2rem' }}>Health Alert</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Your fasting blood sugar (108 mg/dL) is slightly above the normal range. Consider consulting your endocrinologist.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports & Doctors */}
      <div className="grid-2">
        {/* Recent Reports */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1rem' }}>Recent Reports</h3>
            <a href="/report-analyzer" style={{ fontSize: '0.8rem', color: 'var(--color-primary-light)' }}>View all</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {mockReports.slice(0, 4).map(r => (
              <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.625rem', background: 'rgba(255,255,255,0.02)', borderRadius: 8, transition: 'background 0.2s', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
              >
                <div style={{ width: 36, height: 36, borderRadius: 8, background: r.abnormal.length > 0 ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={16} color={r.abnormal.length > 0 ? '#ef4444' : '#10b981'} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{r.date}</div>
                </div>
                {r.abnormal.length > 0 && <span className="badge badge-danger">{r.abnormal.length} abnormal</span>}
                {r.abnormal.length === 0 && <span className="badge badge-success">Normal</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Available Doctors */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1rem' }}>Available Doctors</h3>
            <a href="/doctor" style={{ fontSize: '0.8rem', color: 'var(--color-primary-light)' }}>View all</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {mockDoctors.map(d => (
              <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.625rem', background: 'rgba(255,255,255,0.02)', borderRadius: 8, cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
              >
                <div style={{ position: 'relative' }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>{d.avatar}</div>
                  <div style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: '50%', background: d.status === 'online' ? '#10b981' : '#64748b', border: '2px solid var(--color-bg-card)' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{d.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{d.specialty} • ⭐ {d.rating}</div>
                </div>
                <button className="btn btn-primary btn-sm" style={{ fontSize: '0.7rem' }}>Consult</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
