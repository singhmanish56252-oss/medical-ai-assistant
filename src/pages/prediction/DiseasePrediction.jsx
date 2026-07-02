import React, { useState } from 'react';
import { Brain, Heart, Droplets, Activity, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { mockDiseaseModels } from '../../data/mockData';
import { RadialBarChart, RadialBar, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const diseases = [
  {
    id: 'diabetes',
    label: 'Diabetes',
    icon: Droplets,
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg,#f59e0b,#d97706)',
    fields: [
      { key: 'glucose', label: 'Fasting Glucose (mg/dL)', type: 'number', placeholder: '90–140', min: 60, max: 400 },
      { key: 'bmi', label: 'BMI', type: 'number', placeholder: '18.5–40', min: 10, max: 60 },
      { key: 'age', label: 'Age (years)', type: 'number', placeholder: '20–80', min: 1, max: 120 },
      { key: 'hbA1c', label: 'HbA1c (%)', type: 'number', placeholder: '4–10', min: 4, max: 14 },
      { key: 'familyHistory', label: 'Family History of Diabetes', type: 'boolean' },
    ]
  },
  {
    id: 'heart',
    label: 'Heart Disease',
    icon: Heart,
    color: '#ef4444',
    gradient: 'linear-gradient(135deg,#ef4444,#dc2626)',
    fields: [
      { key: 'age', label: 'Age (years)', type: 'number', placeholder: '20–80' },
      { key: 'cholesterol', label: 'Total Cholesterol (mg/dL)', type: 'number', placeholder: '150–300' },
      { key: 'bp', label: 'Systolic Blood Pressure', type: 'number', placeholder: '90–180' },
      { key: 'smoker', label: 'Current Smoker', type: 'boolean' },
      { key: 'diabetes', label: 'Diabetic', type: 'boolean' },
    ]
  },
  {
    id: 'kidney',
    label: 'Kidney Disease',
    icon: Activity,
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg,#8b5cf6,#6d28d9)',
    fields: [
      { key: 'creatinine', label: 'Serum Creatinine (mg/dL)', type: 'number', placeholder: '0.5–3.0' },
      { key: 'egfr', label: 'eGFR (mL/min/1.73m²)', type: 'number', placeholder: '15–120' },
      { key: 'proteinuria', label: 'Proteinuria Detected', type: 'boolean' },
      { key: 'diabetes', label: 'Diabetic', type: 'boolean' },
    ]
  },
  {
    id: 'liver',
    label: 'Liver Disease',
    icon: Brain,
    color: '#10b981',
    gradient: 'linear-gradient(135deg,#10b981,#059669)',
    fields: [
      { key: 'alt', label: 'ALT (U/L)', type: 'number', placeholder: '7–80' },
      { key: 'ast', label: 'AST (U/L)', type: 'number', placeholder: '10–60' },
      { key: 'bilirubin', label: 'Total Bilirubin (mg/dL)', type: 'number', placeholder: '0.2–2.0' },
      { key: 'alcohol', label: 'Regular Alcohol Use', type: 'boolean' },
    ]
  }
];

const riskConfig = {
  low: { color: '#10b981', label: 'Low Risk', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', icon: CheckCircle2, message: 'Your results look good! Maintain your healthy lifestyle.' },
  medium: { color: '#f59e0b', label: 'Medium Risk', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', icon: Info, message: 'Some risk factors detected. Regular monitoring and lifestyle changes advised.' },
  high: { color: '#ef4444', label: 'High Risk', bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', icon: AlertTriangle, message: 'Significant risk factors present. Please consult a specialist immediately.' },
};

export default function DiseasePrediction() {
  const [activeDisease, setActiveDisease] = useState('diabetes');
  const [inputs, setInputs] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const disease = diseases.find(d => d.id === activeDisease);

  const predict = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    const res = mockDiseaseModels[activeDisease](inputs);
    setResult(res);
    setLoading(false);
  };

  const reset = () => { setInputs({}); setResult(null); };

  const gaugeData = result ? [{ name: 'Risk', value: result.score, fill: riskConfig[result.risk].color }] : [];

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <h1>Disease Prediction Engine</h1>
        <p>AI-powered ML models to assess your risk for major diseases</p>
      </div>

      {/* Disease Selector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0.875rem', marginBottom: '2rem' }}>
        {diseases.map(d => (
          <button key={d.id} onClick={() => { setActiveDisease(d.id); reset(); }}
            style={{
              padding: '1.25rem', borderRadius: 14, border: '2px solid',
              borderColor: activeDisease === d.id ? d.color : 'var(--color-border)',
              background: activeDisease === d.id ? `${d.color}15` : 'var(--color-bg-card)',
              cursor: 'pointer', transition: 'all 0.25s', textAlign: 'center',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.625rem',
              fontFamily: 'var(--font-primary)',
              transform: activeDisease === d.id ? 'translateY(-2px)' : 'none',
              boxShadow: activeDisease === d.id ? `0 8px 24px ${d.color}25` : 'none',
            }}
            id={`disease-tab-${d.id}`}
          >
            <div style={{ width: 48, height: 48, borderRadius: 12, background: activeDisease === d.id ? d.gradient : `${d.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.25s' }}>
              <d.icon size={22} color={activeDisease === d.id ? 'white' : d.color} />
            </div>
            <span style={{ fontWeight: 700, fontSize: '0.875rem', color: activeDisease === d.id ? d.color : 'var(--color-text-secondary)' }}>{d.label}</span>
          </button>
        ))}
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Input Form */}
        <div className="card animate-scaleIn">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1.5rem' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: disease.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <disease.icon size={22} color="white" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '0.125rem' }}>{disease.label} Risk Assessment</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', margin: 0 }}>Enter your medical parameters</p>
            </div>
          </div>

          {disease.fields.map(field => (
            <div key={field.key} className="form-group">
              <label className="form-label">{field.label}</label>
              {field.type === 'boolean' ? (
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {['Yes', 'No'].map(v => (
                    <button key={v} type="button" onClick={() => setInputs({ ...inputs, [field.key]: v === 'Yes' })}
                      style={{
                        flex: 1, padding: '0.75rem', borderRadius: 10, border: '1px solid',
                        borderColor: (inputs[field.key] === true && v === 'Yes') || (inputs[field.key] === false && v === 'No') ? disease.color : 'var(--color-border)',
                        background: (inputs[field.key] === true && v === 'Yes') || (inputs[field.key] === false && v === 'No') ? `${disease.color}15` : 'transparent',
                        color: (inputs[field.key] === true && v === 'Yes') || (inputs[field.key] === false && v === 'No') ? disease.color : 'var(--color-text-muted)',
                        cursor: 'pointer', fontWeight: 700, fontSize: '0.875rem', fontFamily: 'var(--font-primary)', transition: 'all 0.2s',
                      }}
                      id={`field-${field.key}-${v}`}
                    >{v}</button>
                  ))}
                </div>
              ) : (
                <input
                  type="number"
                  className="form-input"
                  placeholder={field.placeholder}
                  value={inputs[field.key] || ''}
                  onChange={e => setInputs({ ...inputs, [field.key]: Number(e.target.value) })}
                  id={`field-${field.key}`}
                />
              )}
            </div>
          ))}

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button className="btn btn-primary btn-lg" style={{ flex: 1, background: disease.gradient }} onClick={predict} disabled={loading} id="predict-btn">
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="animate-spin" style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block' }} />
                  Predicting...
                </span>
              ) : <><Brain size={18} /> Predict Risk</>}
            </button>
            <button className="btn btn-secondary" onClick={reset} id="reset-btn">Reset</button>
          </div>
        </div>

        {/* Result */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!result && !loading && (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🧬</div>
              <h3 style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>ML Model Ready</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Fill in your health parameters and our trained ML model will assess your disease risk.</p>
            </div>
          )}

          {loading && (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <div style={{ width: 80, height: 80, border: `4px solid ${disease.color}30`, borderTopColor: disease.color, borderRadius: '50%', margin: '0 auto 1.5rem', animation: 'spin 1s linear infinite' }} />
              <h3>Analyzing with ML Model...</h3>
              <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Processing {disease.fields.length} parameters</p>
            </div>
          )}

          {result && (() => {
            const rc = riskConfig[result.risk];
            const RCIcon = rc.icon;
            return (
              <>
                <div className="card animate-scaleIn" style={{ border: `1px solid ${rc.border}`, background: rc.bg }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ width: 56, height: 56, borderRadius: '50%', background: rc.border, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${rc.color}` }}>
                      <RCIcon size={28} color={rc.color} />
                    </div>
                    <div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, color: rc.color, fontFamily: 'Outfit' }}>{rc.label}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{disease.label} Risk Assessment</div>
                    </div>
                    <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                      <div style={{ fontSize: '2.5rem', fontWeight: 900, color: rc.color, fontFamily: 'Outfit', lineHeight: 1 }}>{result.score}%</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>risk score</div>
                    </div>
                  </div>

                  {/* Gauge */}
                  <div style={{ height: 140, position: 'relative' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart cx="50%" cy="80%" innerRadius="60%" outerRadius="90%" startAngle={180} endAngle={0} data={[{ name: 'Risk', value: result.score, fill: rc.color }, { name: 'Remaining', value: 100 - result.score, fill: 'rgba(255,255,255,0.06)' }]}>
                        <RadialBar dataKey="value" cornerRadius={8} />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <div style={{ position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Probability: {(result.probability * 100).toFixed(0)}%</div>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', textAlign: 'center', marginTop: '0.5rem', fontStyle: 'italic' }}>{rc.message}</p>
                </div>

                {/* Feature Importance */}
                <div className="card animate-fadeIn">
                  <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Risk Factors (Explainable AI)</h3>
                  {result.factors.map((f, i) => {
                    const pct = Math.max(20, 100 - i * 18);
                    return (
                      <div key={f} style={{ marginBottom: '0.875rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{f}</span>
                          <span style={{ fontSize: '0.8rem', color: disease.color, fontWeight: 700 }}>{pct}%</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${pct}%`, background: disease.gradient }} />
                        </div>
                      </div>
                    );
                  })}
                  <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: 10, fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                    ⚠️ This is an AI-generated risk assessment for informational purposes. Always consult a qualified physician for diagnosis.
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
