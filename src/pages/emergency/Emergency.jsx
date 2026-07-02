import React, { useState, useEffect, useRef } from 'react';
import { AlertTriangle, Phone, MapPin, Clock, Heart, X, CheckCircle2, Zap, Navigation } from 'lucide-react';
import { mockNearbyHospitals } from '../../data/mockData';

const criticalSymptoms = [
  { label: 'Chest Pain', icon: '💔', critical: true },
  { label: 'Difficulty Breathing', icon: '😮‍💨', critical: true },
  { label: 'Sudden Weakness/Paralysis', icon: '🦽', critical: true },
  { label: 'Loss of Consciousness', icon: '😵', critical: true },
  { label: 'Severe Head Injury', icon: '🤕', critical: true },
  { label: 'Severe Bleeding', icon: '🩸', critical: true },
  { label: 'High Fever (>104°F)', icon: '🌡️', critical: false },
  { label: 'Severe Allergic Reaction', icon: '⚠️', critical: true },
  { label: 'Stroke Symptoms', icon: '🧠', critical: true },
  { label: 'Suspected Poisoning', icon: '☠️', critical: true },
  { label: 'Severe Abdominal Pain', icon: '😣', critical: false },
  { label: 'Broken Bone', icon: '🦴', critical: false },
];

export default function Emergency() {
  const [selected, setSelected] = useState([]);
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [sosTriggered, setSosTriggered] = useState(false);
  const countdownRef = useRef(null);

  const hasCritical = selected.some(s => criticalSymptoms.find(c => c.label === s)?.critical);

  useEffect(() => {
    if (sosActive) {
      countdownRef.current = setInterval(() => {
        setCountdown(c => {
          if (c <= 1) {
            clearInterval(countdownRef.current);
            setSosTriggered(true);
            setSosActive(false);
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    }
    return () => clearInterval(countdownRef.current);
  }, [sosActive]);

  const cancelSOS = () => {
    clearInterval(countdownRef.current);
    setSosActive(false);
    setCountdown(5);
  };

  const triggerSOS = () => {
    setSosActive(true);
    setCountdown(5);
    setSosTriggered(false);
  };

  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <AlertTriangle size={28} color="#ef4444" /> Emergency Detection
        </h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Critical symptom detection, SOS alert, and nearest emergency services</p>
      </div>

      {/* SOS Banner */}
      {sosTriggered ? (
        <div className="animate-scaleIn" style={{ padding: '2rem', background: 'rgba(239,68,68,0.15)', border: '2px solid rgba(239,68,68,0.6)', borderRadius: 16, marginBottom: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚨</div>
          <h2 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>SOS Alert Sent!</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Emergency contacts and nearest hospitals have been notified. Help is on the way.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="tel:112" className="btn btn-danger btn-lg">
              <Phone size={18} /> Call 112 (Emergency)
            </a>
            <button className="btn btn-secondary" onClick={() => setSosTriggered(false)}>Dismiss</button>
          </div>
        </div>
      ) : sosActive ? (
        <div style={{ padding: '2rem', background: 'rgba(239,68,68,0.1)', border: '2px solid rgba(239,68,68,0.4)', borderRadius: 16, marginBottom: '2rem', textAlign: 'center', animation: 'pulse 0.8s infinite' }}>
          <div style={{ fontSize: '5rem', fontWeight: 900, fontFamily: 'Outfit', color: '#ef4444', lineHeight: 1, marginBottom: '0.5rem' }}>{countdown}</div>
          <h3 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Sending SOS Alert...</h3>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Emergency alert will be sent in {countdown} seconds</p>
          <button className="btn btn-secondary btn-lg" onClick={cancelSOS} id="cancel-sos">
            <X size={18} /> Cancel SOS
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button
            className="btn btn-danger btn-lg"
            style={{ flex: 1, minWidth: 200, fontSize: '1.1rem', padding: '1.25rem 2rem', boxShadow: '0 0 30px rgba(239,68,68,0.4)', animation: 'pulse 2s infinite' }}
            onClick={triggerSOS}
            id="sos-btn"
          >
            🚨 SOS Emergency Alert
          </button>
          <a href="tel:112" className="btn btn-lg" style={{ background: 'linear-gradient(135deg,#dc2626,#991b1b)', color: 'white', flex: 1, minWidth: 200 }} id="call-112">
            <Phone size={20} /> Call 112 (Ambulance)
          </a>
          <a href="tel:104" className="btn btn-lg" style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)', color: 'white', flex: 1, minWidth: 200 }} id="call-104">
            <Heart size={20} /> Call 104 (Health Helpline)
          </a>
        </div>
      )}

      <div className="grid-2">
        {/* Critical Symptoms */}
        <div>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>
              Describe Your Emergency
              {hasCritical && <span style={{ marginLeft: '0.75rem', background: 'rgba(239,68,68,0.15)', color: '#ef4444', padding: '2px 10px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 700 }}>⚠ CRITICAL DETECTED</span>}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {criticalSymptoms.map(s => (
                <button
                  key={s.label}
                  onClick={() => setSelected(prev => prev.includes(s.label) ? prev.filter(x => x !== s.label) : [...prev, s.label])}
                  style={{
                    padding: '0.75rem', borderRadius: 10, border: '1px solid',
                    borderColor: selected.includes(s.label) ? (s.critical ? '#ef4444' : '#f59e0b') : 'var(--color-border)',
                    background: selected.includes(s.label) ? (s.critical ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)') : 'rgba(255,255,255,0.02)',
                    cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-primary)',
                    display: 'flex', alignItems: 'center', gap: '0.625rem', transition: 'all 0.2s',
                  }}
                  id={`emergency-${s.label.replace(/ /g, '-')}`}
                >
                  <span style={{ fontSize: '1.25rem' }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: selected.includes(s.label) ? (s.critical ? '#f87171' : '#fbbf24') : 'var(--color-text-primary)' }}>{s.label}</div>
                    {s.critical && <div style={{ fontSize: '0.65rem', color: '#ef4444' }}>Critical</div>}
                  </div>
                  {selected.includes(s.label) && <CheckCircle2 size={16} color={s.critical ? '#ef4444' : '#f59e0b'} style={{ marginLeft: 'auto' }} />}
                </button>
              ))}
            </div>

            {hasCritical && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 12, animation: 'pulse 1.5s infinite' }}>
                <div style={{ fontWeight: 700, color: '#ef4444', marginBottom: '0.5rem' }}>⚠️ CRITICAL SYMPTOMS DETECTED</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                  You have selected potentially life-threatening symptoms. Please seek immediate medical attention.
                </div>
                <button className="btn btn-danger w-full" onClick={triggerSOS} id="critical-sos">
                  <Zap size={16} /> Trigger Emergency SOS
                </button>
              </div>
            )}
          </div>

          {/* First Aid Tips */}
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '0.875rem' }}>Quick First Aid Reminders</h3>
            {[
              { title: 'CPR', tip: 'Push hard and fast in center of chest. 100–120 compressions/min.', color: '#ef4444' },
              { title: 'Choking', tip: 'Lean forward, 5 sharp back blows. Then Heimlich maneuver.', color: '#f59e0b' },
              { title: 'Severe Bleeding', tip: 'Apply firm pressure with cloth. Elevate the wound above heart.', color: '#8b5cf6' },
              { title: 'Burns', tip: 'Cool under cold running water for 10+ minutes. Do NOT use ice.', color: '#3b82f6' },
            ].map(tip => (
              <div key={tip.title} style={{ display: 'flex', gap: '0.875rem', padding: '0.625rem 0', borderBottom: '1px solid var(--color-border)' }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: `${tip.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Heart size={16} color={tip.color} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.2rem' }}>{tip.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>{tip.tip}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nearby Hospitals */}
        <div>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1rem' }}>Nearby Hospitals</h3>
              <button className="btn btn-ghost btn-sm" id="refresh-hospitals">
                <Navigation size={14} /> Locate Me
              </button>
            </div>
            {mockNearbyHospitals.map((h, i) => (
              <div key={i} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: 10, marginBottom: '0.625rem', border: '1px solid var(--color-border)', transition: 'all 0.2s', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>{h.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                      <MapPin size={13} /> {h.distance}
                      {h.emergency && <span style={{ color: '#ef4444', fontWeight: 700 }}>• 24/7 Emergency</span>}
                    </div>
                  </div>
                  <a href={`tel:${h.phone}`} className="btn btn-danger btn-sm" id={`call-${h.name.replace(/ /g, '-')}`}>
                    <Phone size={13} /> Call
                  </a>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '0.375rem' }}>{h.phone}</div>
              </div>
            ))}
          </div>

          {/* Emergency Contacts */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1rem' }}>Emergency Contacts</h3>
              <button className="btn btn-ghost btn-sm" id="add-contact">+ Add</button>
            </div>
            {[
              { name: 'Priya Singh', relation: 'Spouse', phone: '+91 98765 11111' },
              { name: 'Dr. Priya Sharma', relation: 'Cardiologist', phone: '011-7179-1090' },
              { name: 'AIIMS Emergency', relation: 'Hospital', phone: '011-2659-3000' },
            ].map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', padding: '0.625rem 0', borderBottom: i < 2 ? '1px solid var(--color-border)' : 'none' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 700, flexShrink: 0 }}>
                  {c.name.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>{c.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{c.relation}</div>
                </div>
                <a href={`tel:${c.phone}`} className="btn btn-ghost btn-sm">
                  <Phone size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
