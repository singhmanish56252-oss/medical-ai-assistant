import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Image, CheckCircle2, AlertCircle, X, Download, Eye, Zap } from 'lucide-react';
import { mockReports } from '../../data/mockData';

const mockOcrResult = {
  summary: 'Complete Blood Count (CBC) Report Analysis',
  patient: 'Arjun Singh | DOB: 15/03/1994 | Lab ID: LAB-2026-0610',
  values: [
    { name: 'Hemoglobin', value: '11.2 g/dL', normal: '13.5–17.5 g/dL', status: 'low', importance: 'high' },
    { name: 'WBC Count', value: '11,400 /μL', normal: '4,500–11,000 /μL', status: 'high', importance: 'high' },
    { name: 'Platelets', value: '210,000 /μL', normal: '150,000–400,000 /μL', status: 'normal', importance: 'medium' },
    { name: 'RBC Count', value: '4.1 M/μL', normal: '4.5–5.5 M/μL', status: 'low', importance: 'medium' },
    { name: 'Hematocrit', value: '37.5%', normal: '41–53%', status: 'low', importance: 'medium' },
    { name: 'MCV', value: '78 fL', normal: '80–100 fL', status: 'low', importance: 'low' },
    { name: 'Neutrophils', value: '74%', normal: '50–70%', status: 'high', importance: 'medium' },
    { name: 'Lymphocytes', value: '18%', normal: '20–40%', status: 'low', importance: 'low' },
  ],
  aiSummary: 'The CBC report reveals mild anemia (low hemoglobin, RBC, hematocrit) with microcytic features (low MCV), suggesting iron deficiency anemia. Elevated WBC with neutrophilia indicates an active infection or inflammatory process. Platelets are within normal range. Recommend: serum ferritin, TIBC, CRP, and peripheral blood smear. Consider iron supplementation after further evaluation.',
  recommendations: ['Consult a hematologist for further evaluation', 'Iron studies: Serum Ferritin, Serum Iron, TIBC', 'C-Reactive Protein (CRP) test for inflammation', 'Peripheral blood smear examination', 'Consider dietary iron-rich foods'],
};

const statusConfig = {
  low: { color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', label: '↓ Low' },
  high: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)', label: '↑ High' },
  normal: { color: '#10b981', bg: 'rgba(16,185,129,0.1)', label: '✓ Normal' },
};

export default function ReportAnalyzer() {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [phase, setPhase] = useState('');

  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setResult(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  const analyze = async () => {
    setAnalyzing(true);
    setProgress(0);

    const phases = [
      { label: 'Extracting text via OCR...', end: 30 },
      { label: 'Parsing medical values...', end: 55 },
      { label: 'Cross-referencing reference ranges...', end: 75 },
      { label: 'Generating AI summary...', end: 92 },
      { label: 'Highlighting abnormal values...', end: 100 },
    ];

    for (const p of phases) {
      setPhase(p.label);
      while (true) {
        await new Promise(r => setTimeout(r, 80));
        setProgress(prev => {
          if (prev >= p.end) return prev;
          return prev + 1;
        });
        const current = await new Promise(r => setProgress(prev => { r(prev); return prev; }));
        if (current >= p.end) break;
      }
    }

    await new Promise(r => setTimeout(r, 400));
    setResult(mockOcrResult);
    setAnalyzing(false);
    setProgress(100);
  };

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <h1>Report Analyzer</h1>
        <p>Upload medical reports for AI-powered OCR extraction and intelligent analysis</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Upload Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Dropzone */}
          <div
            {...getRootProps()}
            style={{
              border: `2px dashed ${isDragActive ? '#3b82f6' : 'var(--color-border)'}`,
              borderRadius: 16, padding: '2.5rem',
              background: isDragActive ? 'rgba(59,130,246,0.06)' : 'var(--color-bg-card)',
              cursor: 'pointer', transition: 'all 0.25s', textAlign: 'center',
            }}
            id="dropzone"
          >
            <input {...getInputProps()} />
            <div style={{ marginBottom: '1rem', animation: isDragActive ? 'float 1s ease-in-out infinite' : 'none' }}>
              {isDragActive
                ? <div style={{ fontSize: '3rem' }}>📄</div>
                : <Upload size={42} color={isDragActive ? '#3b82f6' : 'var(--color-text-muted)'} style={{ margin: '0 auto' }} />
              }
            </div>
            <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>
              {isDragActive ? 'Drop your report here!' : 'Upload Medical Report'}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
              PDF, PNG, JPG supported • Max 10MB
            </div>
            <button className="btn btn-secondary btn-sm" type="button">Browse Files</button>
          </div>

          {/* Uploaded file */}
          {file && !analyzing && !result && (
            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid rgba(59,130,246,0.3)', background: 'rgba(59,130,246,0.06)', padding: '1rem 1.25rem' }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(59,130,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {file.type.includes('pdf') ? <FileText size={20} color="#3b82f6" /> : <Image size={20} color="#3b82f6" />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{(file.size / 1024).toFixed(1)} KB • Ready to analyze</div>
              </div>
              <X size={16} style={{ cursor: 'pointer', color: 'var(--color-text-muted)', flexShrink: 0 }} onClick={() => setFile(null)} />
            </div>
          )}

          {/* Progress */}
          {analyzing && (
            <div className="card" style={{ border: '1px solid rgba(59,130,246,0.3)' }}>
              <div style={{ fontWeight: 700, marginBottom: '0.875rem' }}>Analyzing Report...</div>
              <div className="progress-bar" style={{ height: 10, marginBottom: '0.75rem' }}>
                <div className="progress-fill" style={{ width: `${progress}%`, background: 'linear-gradient(90deg,#3b82f6,#06b6d4)', transition: 'width 0.1s linear' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                <span>{phase}</span>
                <span style={{ color: '#3b82f6', fontWeight: 700 }}>{progress}%</span>
              </div>
              {['OCR Extraction', 'Value Parsing', 'Range Check', 'AI Summary', 'Highlights'].map((s, i) => {
                const stepPct = (i + 1) * 20;
                const done = progress >= stepPct;
                const active = progress >= stepPct - 20 && progress < stepPct;
                return (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.375rem 0' }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: done ? 'rgba(16,185,129,0.2)' : active ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.05)', transition: 'all 0.3s', flexShrink: 0 }}>
                      {done ? <CheckCircle2 size={12} color="#10b981" /> : active ? <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#3b82f6', animation: 'pulse 1s infinite', display: 'block' }} /> : <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'block' }} />}
                    </div>
                    <span style={{ fontSize: '0.8rem', color: done ? '#10b981' : active ? '#3b82f6' : 'var(--color-text-muted)', fontWeight: done || active ? 600 : 400 }}>{s}</span>
                  </div>
                );
              })}
            </div>
          )}

          {!analyzing && (
            <button className="btn btn-primary btn-lg w-full" onClick={analyze} disabled={!file || analyzing} id="analyze-report-btn">
              <Zap size={18} /> {result ? 'Re-analyze' : 'Analyze Report'}
            </button>
          )}

          {/* Previous Reports */}
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: '0.875rem' }}>Previous Reports</h3>
            {mockReports.map(r => (
              <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem', borderRadius: 8, cursor: 'pointer', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <FileText size={16} color={r.abnormal.length > 0 ? '#ef4444' : '#10b981'} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{r.name}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>{r.date}</div>
                </div>
                {r.abnormal.length > 0 ? <span className="badge badge-danger">{r.abnormal.length} abnormal</span> : <span className="badge badge-success">Normal</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Results Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!result && !analyzing && (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔬</div>
              <h3 style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>AI Analysis Engine Ready</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Upload a blood report, X-ray, or any medical document to get an instant AI-powered analysis with highlighted abnormal values.</p>
            </div>
          )}

          {result && (
            <>
              {/* Summary Card */}
              <div className="card animate-scaleIn" style={{ border: '1px solid rgba(59,130,246,0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{result.summary}</h3>
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>{result.patient}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-ghost btn-sm" id="view-report"><Eye size={14} /> View</button>
                    <button className="btn btn-secondary btn-sm" id="download-report"><Download size={14} /> Export</button>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {['low', 'high', 'normal'].map(s => {
                    const count = result.values.filter(v => v.status === s).length;
                    const sc = statusConfig[s];
                    return count > 0 && (
                      <div key={s} style={{ padding: '0.375rem 0.875rem', borderRadius: 20, background: sc.bg, color: sc.color, fontSize: '0.78rem', fontWeight: 700 }}>
                        {count} {sc.label}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Values Table */}
              <div className="card animate-fadeIn">
                <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Lab Values</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {result.values.map((v, i) => {
                    const sc = statusConfig[v.status];
                    return (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', padding: '0.75rem 1rem', borderRadius: 10,
                        background: v.status !== 'normal' ? sc.bg : 'rgba(255,255,255,0.02)',
                        border: `1px solid ${v.status !== 'normal' ? sc.color + '30' : 'transparent'}`,
                      }}>
                        <div style={{ flex: 1, fontWeight: 600, fontSize: '0.875rem' }}>{v.name}</div>
                        <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1rem', color: sc.color, marginRight: '1rem' }}>{v.value}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', marginRight: '1rem', minWidth: 100 }}>Normal: {v.normal}</div>
                        <span style={{ padding: '3px 10px', borderRadius: 20, background: sc.bg, color: sc.color, fontSize: '0.7rem', fontWeight: 700, minWidth: 60, textAlign: 'center' }}>{sc.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* AI Summary */}
              <div className="card animate-fadeIn" style={{ border: '1px solid rgba(59,130,246,0.2)', background: 'rgba(59,130,246,0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap size={18} color="white" />
                  </div>
                  <h3 style={{ fontSize: '1rem' }}>AI Summary & Interpretation</h3>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '1rem' }}>{result.aiSummary}</p>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.5rem' }}>Recommended Next Steps:</div>
                  {result.recommendations.map((r, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', padding: '0.3rem 0' }}>
                      <CheckCircle2 size={14} color="#10b981" style={{ flexShrink: 0, marginTop: 1 }} />
                      <span style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
