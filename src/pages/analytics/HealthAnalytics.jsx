import React, { useState } from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  ReferenceLine
} from 'recharts';
import { Activity, Heart, Droplets, Weight, Plus, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { mockVitals, mockHealthScore } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.8rem' }}>
        <div style={{ color: 'var(--color-text-muted)', marginBottom: 4 }}>{label}</div>
        {payload.map((p, i) => <div key={i} style={{ color: p.color, fontWeight: 700 }}>{p.name}: {p.value} {p.unit}</div>)}
      </div>
    );
  }
  return null;
};

const bmiRanges = [
  { label: 'Underweight', range: '< 18.5', color: '#3b82f6', min: 0, max: 18.4 },
  { label: 'Normal', range: '18.5–24.9', color: '#10b981', min: 18.5, max: 24.9 },
  { label: 'Overweight', range: '25–29.9', color: '#f59e0b', min: 25, max: 29.9 },
  { label: 'Obese', range: '≥ 30', color: '#ef4444', min: 30, max: 50 },
];

export default function HealthAnalytics() {
  const [timeRange, setTimeRange] = useState('week');
  const [bmiHeight, setBmiHeight] = useState(175);
  const [bmiWeight, setBmiWeight] = useState(78);
  const [showAddModal, setShowAddModal] = useState(false);

  const bmi = (bmiWeight / ((bmiHeight / 100) ** 2)).toFixed(1);
  const bmiCategory = bmi < 18.5 ? bmiRanges[0] : bmi < 25 ? bmiRanges[1] : bmi < 30 ? bmiRanges[2] : bmiRanges[3];
  const bmiPct = Math.min(((bmi - 10) / 40) * 100, 100);

  const healthCategories = Object.entries(mockHealthScore.categories);

  return (
    <div className="animate-fadeIn">
      <div className="page-header-actions" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Health Analytics</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Track your vitals, trends, and health score over time</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <div className="tabs">
            {['week', 'month'].map(r => (
              <button key={r} className={`tab-btn ${timeRange === r ? 'active' : ''}`} onClick={() => setTimeRange(r)} id={`range-${r}`}>
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)} id="add-reading-btn">
            <Plus size={14} /> Add Reading
          </button>
        </div>
      </div>

      {/* Health Score Banner */}
      <div style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(139,92,246,0.1) 100%)', border: '1px solid rgba(59,130,246,0.25)', borderRadius: 16, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3.5rem', fontWeight: 900, fontFamily: 'Outfit', background: 'linear-gradient(135deg,#3b82f6,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{mockHealthScore.overall}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Overall Health Score</div>
        </div>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem' }}>
          {healthCategories.map(([key, val]) => (
            <div key={key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                <span style={{ fontSize: '0.78rem', textTransform: 'capitalize', color: 'var(--color-text-secondary)', fontWeight: 600 }}>{key}</span>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: val >= 75 ? '#10b981' : val >= 50 ? '#f59e0b' : '#ef4444' }}>{val}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${val}%`, background: val >= 75 ? 'linear-gradient(90deg,#10b981,#059669)' : val >= 50 ? 'linear-gradient(90deg,#f59e0b,#d97706)' : 'linear-gradient(90deg,#ef4444,#dc2626)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BP & Sugar Charts */}
      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem' }}>Blood Pressure</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: 0 }}>Systolic / Diastolic (mmHg)</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span className="badge badge-primary">Systolic</span>
              <span className="badge badge-accent">Diastolic</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={mockVitals.bpReadings}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tickFormatter={d => d.slice(5)} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 160]} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={120} stroke="rgba(239,68,68,0.3)" strokeDasharray="4 4" label={{ value: 'Normal', fill: '#ef4444', fontSize: 10, position: 'right' }} />
              <Line type="monotone" dataKey="systolic" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} activeDot={{ r: 6 }} name="Systolic" />
              <Line type="monotone" dataKey="diastolic" stroke="#06b6d4" strokeWidth={2.5} dot={{ fill: '#06b6d4', r: 4 }} activeDot={{ r: 6 }} name="Diastolic" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem' }}>Blood Sugar</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: 0 }}>Fasting / Post-Meal (mg/dL)</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span className="badge badge-warning">Fasting</span>
              <span className="badge badge-danger">Post-Meal</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockVitals.sugarReadings} barSize={14} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tickFormatter={d => d.slice(5)} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[80, 220]} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={100} stroke="rgba(16,185,129,0.4)" strokeDasharray="4 4" />
              <Bar dataKey="fasting" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Fasting" />
              <Bar dataKey="postMeal" fill="#ec4899" radius={[4, 4, 0, 0]} name="Post-Meal" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* BMI + Risk Score */}
      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        {/* BMI Calculator */}
        <div className="card">
          <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>BMI Calculator</h3>
          <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Height (cm)</label>
              <input type="number" className="form-input" value={bmiHeight} onChange={e => setBmiHeight(Number(e.target.value))} id="bmi-height" />
            </div>
            <div className="form-group">
              <label className="form-label">Weight (kg)</label>
              <input type="number" className="form-input" value={bmiWeight} onChange={e => setBmiWeight(Number(e.target.value))} id="bmi-weight" />
            </div>
          </div>

          {/* BMI Gauge */}
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, fontFamily: 'Outfit', color: bmiCategory.color, lineHeight: 1 }}>{bmi}</div>
            <div style={{ fontSize: '0.875rem', fontWeight: 700, color: bmiCategory.color }}>{bmiCategory.label}</div>
          </div>

          {/* BMI Scale */}
          <div style={{ position: 'relative', height: 20, borderRadius: 10, background: 'linear-gradient(90deg, #3b82f6 0%, #10b981 30%, #f59e0b 65%, #ef4444 100%)', marginBottom: '0.5rem' }}>
            <div style={{ position: 'absolute', top: -4, width: 28, height: 28, borderRadius: '50%', background: 'white', border: `3px solid ${bmiCategory.color}`, left: `calc(${Math.min(bmiPct, 96)}% - 14px)`, transition: 'left 0.4s ease', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
            <span>10</span><span>18.5</span><span>25</span><span>30</span><span>40+</span>
          </div>

          {/* Range Legend */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '1rem' }}>
            {bmiRanges.map(r => (
              <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem' }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: r.color, flexShrink: 0 }} />
                <span style={{ color: bmiCategory.label === r.label ? r.color : 'var(--color-text-muted)', fontWeight: bmiCategory.label === r.label ? 700 : 400 }}>{r.label} ({r.range})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Health Risk Score */}
        <div className="card">
          <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>Health Risk Score</h3>
          {[
            { label: 'Cardiovascular Risk', score: 35, color: '#ef4444' },
            { label: 'Metabolic Risk', score: 42, color: '#f59e0b' },
            { label: 'Cancer Risk', score: 18, color: '#8b5cf6' },
            { label: 'Respiratory Risk', score: 12, color: '#06b6d4' },
            { label: 'Neurological Risk', score: 22, color: '#3b82f6' },
          ].map(r => (
            <div key={r.label} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.375rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{r.label}</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 800, color: r.color, fontFamily: 'Outfit' }}>{r.score}%</span>
              </div>
              <div className="progress-bar" style={{ height: 8 }}>
                <div className="progress-fill" style={{ width: `${r.score}%`, background: r.color }} />
              </div>
            </div>
          ))}

          <div style={{ marginTop: '1rem', padding: '0.875rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10 }}>
            <div style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 700, marginBottom: '0.25rem' }}>Overall Risk Assessment</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Your cardiovascular and metabolic risks are elevated. Consider lifestyle modifications and regular check-ups.</div>
          </div>
        </div>
      </div>

      {/* Add Reading Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Add New Reading</h3>
            <div className="form-group">
              <label className="form-label">Reading Type</label>
              <select className="form-select" id="add-type">
                <option>Blood Pressure</option>
                <option>Blood Sugar</option>
                <option>Weight</option>
                <option>Heart Rate</option>
              </select>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Value 1</label>
                <input type="number" className="form-input" placeholder="e.g. 120" id="add-val1" />
              </div>
              <div className="form-group">
                <label className="form-label">Value 2 (optional)</label>
                <input type="number" className="form-input" placeholder="e.g. 80" id="add-val2" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Date & Time</label>
              <input type="datetime-local" className="form-input" defaultValue={new Date().toISOString().slice(0,16)} id="add-datetime" />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)} id="save-reading-btn">Save Reading</button>
              <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
