import React, { useState } from 'react';
import { Search, Plus, X, ChevronRight, AlertCircle, CheckCircle2, Clock, Zap } from 'lucide-react';
import { mockSymptomAnalysis } from '../../data/mockData';

const allSymptoms = [
  'Fever', 'Headache', 'Cough', 'Sore Throat', 'Runny Nose', 'Fatigue',
  'Body Pain', 'Nausea', 'Vomiting', 'Diarrhea', 'Chest Pain', 'Shortness of Breath',
  'Dizziness', 'Loss of Appetite', 'Sweating', 'Chills', 'Joint Pain', 'Back Pain',
  'Skin Rash', 'Itching', 'Swelling', 'Blurred Vision', 'Ear Pain', 'Stomach Cramps',
  'Constipation', 'Frequent Urination', 'Dark Urine', 'Jaundice', 'Anxiety', 'Insomnia',
  'Palpitations', 'Numbness', 'Weight Loss', 'Night Sweats', 'Dry Mouth',
];

const severityConfig = {
  mild: { color: '#10b981', bg: 'rgba(16,185,129,0.1)', label: 'Mild', icon: CheckCircle2 },
  moderate: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', label: 'Moderate', icon: Clock },
  severe: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)', label: 'Severe', icon: AlertCircle },
  critical: { color: '#ec4899', bg: 'rgba(236,72,153,0.1)', label: 'Critical', icon: Zap },
};

export default function SymptomChecker() {
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [duration, setDuration] = useState('');
  const [intensity, setIntensity] = useState(5);

  const filtered = allSymptoms.filter(s =>
    s.toLowerCase().includes(search.toLowerCase()) && !selected.includes(s)
  );

  const addSymptom = (s) => {
    if (!selected.includes(s)) setSelected([...selected, s]);
    setSearch('');
  };

  const removeSymptom = (s) => setSelected(selected.filter(x => x !== s));

  const analyze = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setResult(mockSymptomAnalysis(selected));
    setLoading(false);
  };

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <h1>AI Symptom Analyzer</h1>
        <p>Describe your symptoms and our AI will suggest possible conditions with confidence scores</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Input Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Symptom Search */}
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Select Your Symptoms</h3>

            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Search symptoms..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                id="symptom-search"
              />
              {/* Dropdown */}
              {search && (
                <div style={{
                  position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 50,
                  background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
                  borderRadius: 12, marginTop: 4, maxHeight: 200, overflowY: 'auto', boxShadow: 'var(--shadow-card)'
                }}>
                  {filtered.slice(0, 8).map(s => (
                    <div key={s} onClick={() => addSymptom(s)} style={{
                      padding: '0.625rem 1rem', cursor: 'pointer', fontSize: '0.875rem',
                      transition: 'background 0.15s', display: 'flex', alignItems: 'center', gap: '0.5rem'
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(59,130,246,0.08)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <Plus size={14} color="var(--color-primary-light)" />
                      {s}
                    </div>
                  ))}
                  {filtered.length === 0 && <div style={{ padding: '0.875rem 1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>No symptoms found</div>}
                </div>
              )}
            </div>

            {/* Common Symptoms Quick Select */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Common Symptoms</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                {allSymptoms.slice(0, 15).map(s => (
                  <button key={s} onClick={() => addSymptom(s)} disabled={selected.includes(s)} style={{
                    padding: '0.3rem 0.75rem', borderRadius: 20, fontSize: '0.78rem', cursor: 'pointer',
                    border: '1px solid var(--color-border)', background: selected.includes(s) ? 'var(--color-primary-glow)' : 'transparent',
                    color: selected.includes(s) ? 'var(--color-primary-light)' : 'var(--color-text-secondary)',
                    transition: 'all 0.15s', fontFamily: 'var(--font-primary)',
                    opacity: selected.includes(s) ? 0.5 : 1, fontWeight: 500,
                  }}
                    onMouseEnter={e => { if (!selected.includes(s)) e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'; }}
                    onMouseLeave={e => { if (!selected.includes(s)) e.currentTarget.style.borderColor = 'var(--color-border)'; }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected symptoms */}
            {selected.length > 0 && (
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Selected ({selected.length})
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                  {selected.map(s => (
                    <div key={s} style={{
                      display: 'flex', alignItems: 'center', gap: '0.375rem', padding: '0.375rem 0.75rem',
                      background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)',
                      borderRadius: 20, fontSize: '0.8rem', color: '#60a5fa', fontWeight: 600
                    }}>
                      {s}
                      <X size={12} style={{ cursor: 'pointer', opacity: 0.7 }} onClick={() => removeSymptom(s)} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Additional Details */}
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Additional Details</h3>
            <div className="form-group">
              <label className="form-label">Duration</label>
              <select className="form-select" value={duration} onChange={e => setDuration(e.target.value)} id="symptom-duration">
                <option value="">Select duration</option>
                <option>Less than 1 day</option>
                <option>1–3 days</option>
                <option>3–7 days</option>
                <option>1–2 weeks</option>
                <option>More than 2 weeks</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Intensity (1–10): <span style={{ color: 'var(--color-primary-light)', fontWeight: 700 }}>{intensity}</span></label>
              <input type="range" min={1} max={10} value={intensity} onChange={e => setIntensity(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--color-primary)' }} id="symptom-intensity" />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--color-text-muted)', marginTop: 4 }}>
                <span>Mild</span><span>Moderate</span><span>Severe</span>
              </div>
            </div>
          </div>

          <button
            className="btn btn-primary btn-lg w-full"
            onClick={analyze}
            disabled={selected.length === 0 || loading}
            id="analyze-symptoms"
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="animate-spin" style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block' }} />
                Analyzing with AI...
              </span>
            ) : (
              <><Zap size={18} /> Analyze Symptoms</>
            )}
          </button>
        </div>

        {/* Results Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!result && !loading && (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔬</div>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>AI Analysis Ready</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Select your symptoms and click "Analyze" to get AI-powered insights about possible conditions.</p>
            </div>
          )}

          {loading && (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <div style={{ width: 60, height: 60, border: '3px solid var(--color-border)', borderTopColor: '#3b82f6', borderRadius: '50%', margin: '0 auto 1.5rem', animation: 'spin 1s linear infinite' }} />
              <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Analyzing Symptoms...</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Our AI is cross-referencing with medical databases</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1.5rem', textAlign: 'left' }}>
                {['Matching symptom patterns...', 'Cross-referencing WHO database...', 'Calculating confidence scores...'].map((step, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem', background: 'rgba(59,130,246,0.06)', borderRadius: 8 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#3b82f6', animation: 'pulse 1s infinite', animationDelay: `${i * 0.3}s` }} />
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result && (
            <>
              <div className="card animate-scaleIn">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1rem' }}>Possible Conditions</h3>
                  <span className="badge badge-accent">AI Analyzed</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {result.diseases.map((d, i) => {
                    const sev = severityConfig[d.severity];
                    const SevIcon = sev.icon;
                    return (
                      <div key={i} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)', borderRadius: 12, transition: 'all 0.2s', cursor: 'pointer' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>{d.name}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <span style={{ background: sev.bg, color: sev.color, padding: '2px 8px', borderRadius: 20, fontSize: '0.7rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                                <SevIcon size={11} /> {sev.label}
                              </span>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: i === 0 ? '#3b82f6' : 'var(--color-text-secondary)', fontFamily: 'Outfit' }}>{d.confidence}%</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>confidence</div>
                          </div>
                        </div>
                        <div className="progress-bar" style={{ marginBottom: '0.5rem' }}>
                          <div className="progress-fill" style={{ width: `${d.confidence}%`, background: i === 0 ? 'linear-gradient(90deg,#3b82f6,#06b6d4)' : 'rgba(255,255,255,0.2)' }} />
                        </div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', margin: 0 }}>{d.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="card animate-fadeIn" style={{ animationDelay: '0.1s' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>⚕️ Recommendations</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {result.recommendations.map((r, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', padding: '0.625rem', background: 'rgba(16,185,129,0.06)', borderRadius: 8 }}>
                      <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: 1 }} />
                      <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{r}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
                  <button className="btn btn-primary" style={{ flex: 1 }}>Book Doctor <ChevronRight size={16} /></button>
                  <button className="btn btn-secondary" onClick={() => setResult(null)}>Re-analyze</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
