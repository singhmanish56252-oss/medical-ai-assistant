import React, { useState } from 'react';
import { Search, Pill, AlertTriangle, ChevronDown, ChevronUp, Plus, X, Info, Shield } from 'lucide-react';
import { mockMedicines } from '../../data/mockData';

const interactionMatrix = {
  'Metformin-Alcohol': { severity: 'high', effect: 'Increases risk of lactic acidosis' },
  'Amlodipine-Grapefruit juice': { severity: 'medium', effect: 'May increase drug concentration in blood' },
  'Atorvastatin-Erythromycin': { severity: 'high', effect: 'Increases statin levels, risk of myopathy' },
  'Paracetamol-Alcohol': { severity: 'high', effect: 'Increased risk of liver toxicity' },
  'Lisinopril-NSAIDs': { severity: 'medium', effect: 'Reduced antihypertensive effect, kidney stress' },
};

const severityColors = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };

export default function MedicineSearch() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState({});
  const [drugA, setDrugA] = useState('');
  const [drugB, setDrugB] = useState('');
  const [interaction, setInteraction] = useState(null);
  const [activeTab, setActiveTab] = useState('search');

  const filtered = mockMedicines.filter(m =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.generic.toLowerCase().includes(query.toLowerCase()) ||
    m.category.toLowerCase().includes(query.toLowerCase())
  );

  const checkInteraction = () => {
    const key1 = `${drugA}-${drugB}`;
    const key2 = `${drugB}-${drugA}`;
    const result = interactionMatrix[key1] || interactionMatrix[key2];
    setInteraction(result || { severity: 'none', effect: 'No known significant interactions found between these medications.' });
  };

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <h1>Medicine Recommendations</h1>
        <p>Search generic medicines, dosage information, side effects and check drug interactions</p>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: '1.5rem' }}>
        <button className={`tab-btn ${activeTab === 'search' ? 'active' : ''}`} onClick={() => setActiveTab('search')} id="tab-search">Medicine Search</button>
        <button className={`tab-btn ${activeTab === 'interaction' ? 'active' : ''}`} onClick={() => setActiveTab('interaction')} id="tab-interaction">Drug Interaction Checker</button>
      </div>

      {activeTab === 'search' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Search & List */}
          <div>
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Search medicine name, generic name, category..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                id="medicine-search"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {filtered.map(m => (
                <div key={m.id}
                  onClick={() => setSelected(m)}
                  className="card"
                  style={{
                    cursor: 'pointer', padding: '1rem 1.25rem',
                    borderColor: selected?.id === m.id ? 'rgba(59,130,246,0.5)' : 'var(--color-border)',
                    background: selected?.id === m.id ? 'rgba(59,130,246,0.06)' : 'var(--color-bg-card)',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>{m.name}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>{m.generic}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span className="badge badge-primary">{m.category}</span>
                      <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 700 }}>{m.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detail Panel */}
          <div>
            {!selected ? (
              <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <Pill size={48} color="var(--color-text-muted)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>Select a Medicine</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>Click on any medicine to view detailed information</p>
              </div>
            ) : (
              <div className="card animate-scaleIn">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.375rem', marginBottom: '0.25rem' }}>{selected.name}</h2>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{selected.generic}</div>
                  </div>
                  <span className="badge badge-primary" style={{ fontSize: '0.8rem' }}>{selected.category}</span>
                </div>

                {/* Info Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  {[
                    { label: 'Dosage', value: selected.dosage, color: '#3b82f6' },
                    { label: 'Frequency', value: selected.frequency, color: '#10b981' },
                    { label: 'Price', value: selected.price, color: '#f59e0b' },
                    { label: 'Availability', value: selected.available ? 'In Stock' : 'Out of Stock', color: selected.available ? '#10b981' : '#ef4444' },
                  ].map(info => (
                    <div key={info.label} style={{ padding: '0.875rem', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: '1px solid var(--color-border)' }}>
                      <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem' }}>{info.label}</div>
                      <div style={{ fontWeight: 700, color: info.color, fontSize: '0.9rem' }}>{info.value}</div>
                    </div>
                  ))}
                </div>

                <div className="divider" />

                {/* Side Effects */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.625rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Info size={16} color="#f59e0b" /> Side Effects
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                    {selected.sideEffects.map(s => (
                      <span key={s} style={{ padding: '0.25rem 0.75rem', borderRadius: 20, background: 'rgba(245,158,11,0.1)', color: '#fbbf24', fontSize: '0.78rem', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>

                {/* Drug Interactions */}
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.625rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <AlertTriangle size={16} color="#ef4444" /> Known Interactions
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                    {selected.interactions.map(s => (
                      <span key={s} style={{ padding: '0.25rem 0.75rem', borderRadius: 20, background: 'rgba(239,68,68,0.1)', color: '#f87171', fontSize: '0.78rem', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
                  <button className="btn btn-primary" style={{ flex: 1 }}>Add to My Medicines</button>
                  <button className="btn btn-secondary">Save</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'interaction' && (
        <div style={{ maxWidth: 680 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={22} color="#ef4444" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem' }}>Drug Interaction Checker</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: 0 }}>Check for dangerous combinations between two medicines</p>
              </div>
            </div>

            <div className="grid-2" style={{ marginBottom: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Medicine A</label>
                <select className="form-select" value={drugA} onChange={e => { setDrugA(e.target.value); setInteraction(null); }} id="drug-a">
                  <option value="">Select medicine</option>
                  {mockMedicines.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Medicine B</label>
                <select className="form-select" value={drugB} onChange={e => { setDrugB(e.target.value); setInteraction(null); }} id="drug-b">
                  <option value="">Select medicine</option>
                  <option value="Alcohol">Alcohol</option>
                  <option value="Grapefruit juice">Grapefruit Juice</option>
                  {mockMedicines.filter(m => m.name !== drugA).map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                </select>
              </div>
            </div>

            <button className="btn btn-primary w-full" onClick={checkInteraction} disabled={!drugA || !drugB} id="check-interaction-btn">
              <Shield size={16} /> Check Interaction
            </button>

            {interaction && (
              <div style={{
                marginTop: '1.5rem', padding: '1.25rem', borderRadius: 12,
                background: interaction.severity === 'none' ? 'rgba(16,185,129,0.08)' : interaction.severity === 'high' ? 'rgba(239,68,68,0.08)' : 'rgba(245,158,11,0.08)',
                border: `1px solid ${interaction.severity === 'none' ? 'rgba(16,185,129,0.3)' : interaction.severity === 'high' ? 'rgba(239,68,68,0.3)' : 'rgba(245,158,11,0.3)'}`,
                animation: 'scaleIn 0.25s ease',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  {interaction.severity === 'none' ? <Shield size={22} color="#10b981" /> : <AlertTriangle size={22} color={severityColors[interaction.severity]} />}
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: interaction.severity === 'none' ? '#10b981' : severityColors[interaction.severity] }}>
                    {interaction.severity === 'none' ? 'No Significant Interaction' : `${interaction.severity.toUpperCase()} Severity Interaction`}
                  </div>
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>{drugA} + {drugB}:</strong> {interaction.effect}
                </div>
                {interaction.severity !== 'none' && (
                  <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    ⚠️ Consult your doctor or pharmacist before combining these medications.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
