import React, { useState } from 'react';
import { Users, FileText, MessageSquare, Pill, Search, Download, Eye, Star, Activity } from 'lucide-react';
import { mockDoctors, mockReports, mockUser } from '../../data/mockData';

const patients = [
  { id: 'p1', name: 'Arjun Singh', age: 32, gender: 'M', conditions: ['Diabetes', 'Hypertension'], lastVisit: '2026-06-20', status: 'active', risk: 'medium' },
  { id: 'p2', name: 'Sneha Patel', age: 45, gender: 'F', conditions: ['Heart Disease'], lastVisit: '2026-06-18', status: 'active', risk: 'high' },
  { id: 'p3', name: 'Rohan Kumar', age: 28, gender: 'M', conditions: ['Asthma'], lastVisit: '2026-06-15', status: 'inactive', risk: 'low' },
  { id: 'p4', name: 'Meera Nair', age: 55, gender: 'F', conditions: ['Kidney Disease', 'Diabetes'], lastVisit: '2026-06-10', status: 'critical', risk: 'high' },
  { id: 'p5', name: 'Vikram Shah', age: 62, gender: 'M', conditions: ['Hypertension', 'Heart Disease'], lastVisit: '2026-06-08', status: 'active', risk: 'medium' },
];

const riskColors = { low: '#10b981', medium: '#f59e0b', high: '#ef4444' };
const statusColors = { active: '#10b981', inactive: '#64748b', critical: '#ef4444' };

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState('patients');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [search, setSearch] = useState('');
  const [prescription, setPrescription] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'patient', text: 'Dr. Sharma, I\'ve been experiencing increased fatigue lately.', time: '10:30 AM' },
    { role: 'doctor', text: 'Thank you for reaching out, Arjun. This could be related to your blood sugar levels. Have you been monitoring regularly?', time: '10:32 AM' },
    { role: 'patient', text: 'Yes, fasting sugar has been around 115-120 mg/dL this week.', time: '10:35 AM' },
  ]);

  const filtered = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.conditions.join(' ').toLowerCase().includes(search.toLowerCase()));

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    setMessages(m => [...m, { role: 'doctor', text: chatInput, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setChatInput('');
  };

  const stats = [
    { label: 'Total Patients', value: patients.length, icon: Users, color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
    { label: 'Today\'s Appointments', value: 8, icon: Activity, color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    { label: 'Pending Reports', value: 3, icon: FileText, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    { label: 'Critical Patients', value: 1, icon: Star, color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  ];

  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Doctor Panel</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Manage patients, prescriptions, and consultations</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1.25rem', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 700 }}>PS</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>Dr. Priya Sharma</div>
            <div style={{ fontSize: '0.72rem', color: '#10b981' }}>● Online · Cardiologist</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-icon" style={{ background: s.bg }}>
              <s.icon size={20} color={s.color} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>{s.label}</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'Outfit', color: s.color }}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: '1.5rem' }}>
        {['patients', 'chat', 'prescriptions'].map(tab => (
          <button key={tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)} id={`doctor-tab-${tab}`}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Patients Tab */}
      {activeTab === 'patients' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input className="form-input" style={{ paddingLeft: '2.5rem' }} placeholder="Search patients..." value={search} onChange={e => setSearch(e.target.value)} id="patient-search" />
            </div>
            {filtered.map(p => (
              <div key={p.id} onClick={() => setSelectedPatient(p)} className="card" style={{
                cursor: 'pointer', padding: '1rem 1.25rem', marginBottom: '0.625rem',
                borderColor: selectedPatient?.id === p.id ? 'rgba(59,130,246,0.5)' : 'var(--color-border)',
                background: selectedPatient?.id === p.id ? 'rgba(59,130,246,0.06)' : 'var(--color-bg-card)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                  <div style={{ position: 'relative' }}>
                    <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>
                      {p.name.charAt(0)}
                    </div>
                    <div style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: '50%', background: statusColors[p.status], border: '2px solid var(--color-bg-card)' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{p.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{p.age}y, {p.gender} · Last: {p.lastVisit}</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginTop: '0.375rem' }}>
                      {p.conditions.map(c => <span key={c} style={{ padding: '2px 8px', borderRadius: 20, fontSize: '0.68rem', fontWeight: 600, background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}>{c}</span>)}
                    </div>
                  </div>
                  <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: '0.7rem', fontWeight: 700, background: `${riskColors[p.risk]}20`, color: riskColors[p.risk] }}>
                    {p.risk.toUpperCase()} RISK
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Patient Detail */}
          {selectedPatient ? (
            <div className="card animate-scaleIn">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{selectedPatient.name}</h3>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{selectedPatient.age} years • {selectedPatient.gender === 'M' ? 'Male' : 'Female'}</div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-ghost btn-sm" id="view-patient"><Eye size={14} /> View Full</button>
                  <button className="btn btn-secondary btn-sm" id="download-patient"><Download size={14} /></button>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                <div style={{ padding: '0.875rem', background: 'rgba(255,255,255,0.03)', borderRadius: 10 }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.375rem' }}>Conditions</div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {selectedPatient.conditions.map(c => <span key={c} className="badge badge-primary">{c}</span>)}
                  </div>
                </div>
                {mockReports.slice(0, 3).map(r => (
                  <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.625rem 0.875rem', background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
                    <FileText size={16} color={r.abnormal.length > 0 ? '#ef4444' : '#10b981'} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{r.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>{r.date}</div>
                    </div>
                    <button className="btn btn-ghost btn-sm"><Download size={13} /></button>
                  </div>
                ))}
                <button className="btn btn-primary w-full" onClick={() => setActiveTab('prescriptions')} id="write-prescription">
                  <Pill size={16} /> Write Prescription
                </button>
              </div>
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <Users size={48} color="var(--color-text-muted)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ color: 'var(--color-text-secondary)' }}>Select a patient</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>Click on a patient to view their records</p>
            </div>
          )}
        </div>
      )}

      {/* Chat Tab */}
      {activeTab === 'chat' && (
        <div className="card" style={{ height: 500, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)', marginBottom: '1rem' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>AS</div>
            <div>
              <div style={{ fontWeight: 700 }}>Arjun Singh</div>
              <div style={{ fontSize: '0.75rem', color: '#10b981' }}>● Online</div>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: m.role === 'doctor' ? 'flex-end' : 'flex-start' }}>
                <div style={{ maxWidth: '70%', padding: '0.75rem 1rem', borderRadius: m.role === 'doctor' ? '18px 18px 4px 18px' : '18px 18px 18px 4px', background: m.role === 'doctor' ? 'linear-gradient(135deg,#3b82f6,#06b6d4)' : 'var(--color-bg-card)', border: m.role !== 'doctor' ? '1px solid var(--color-border)' : 'none', fontSize: '0.875rem', color: m.role === 'doctor' ? 'white' : 'var(--color-text-primary)' }}>
                  <div>{m.text}</div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '0.25rem' }}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
            <input className="form-input" style={{ flex: 1 }} placeholder="Type your message..." value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} id="doctor-chat-input" />
            <button className="btn btn-primary" onClick={sendMessage} id="doctor-chat-send"><MessageSquare size={16} /> Send</button>
          </div>
        </div>
      )}

      {/* Prescriptions Tab */}
      {activeTab === 'prescriptions' && (
        <div className="grid-2">
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Write Prescription</h3>
            <div className="form-group">
              <label className="form-label">Patient</label>
              <select className="form-select" id="rx-patient">
                {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Diagnosis</label>
              <input className="form-input" placeholder="e.g., Type 2 Diabetes Mellitus" id="rx-diagnosis" />
            </div>
            <div className="form-group">
              <label className="form-label">Prescription</label>
              <textarea className="form-input" rows={6} placeholder="Rx:&#10;1. Tab. Metformin 500mg - BD x 30 days&#10;2. Tab. Amlodipine 5mg - OD x 30 days&#10;..." value={prescription} onChange={e => setPrescription(e.target.value)} id="rx-text" />
            </div>
            <div className="form-group">
              <label className="form-label">Next Follow-up</label>
              <input type="date" className="form-input" id="rx-followup" />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} id="rx-save">Save & Send</button>
              <button className="btn btn-secondary" id="rx-print"><Download size={16} /> Print</button>
            </div>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Recent Prescriptions</h3>
            {['Arjun Singh', 'Sneha Patel', 'Vikram Shah'].map((name, i) => (
              <div key={name} style={{ padding: '0.875rem', background: 'rgba(255,255,255,0.02)', borderRadius: 10, marginBottom: '0.625rem', border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>June {20 - i * 3}, 2026</div>
                  </div>
                  <button className="btn btn-ghost btn-sm"><Download size={13} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
