import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  Search, Upload, Pill, AlertTriangle, CheckCircle, Clock,
  Info, ShieldAlert, Sparkles, ImagePlus, X, Loader,
  FlaskConical, Package, Calendar, Hash, Zap, Activity,
  ChevronRight, RefreshCw
} from 'lucide-react';
import { askMedicineQuestion, analyzeMedicineImage, fileToBase64, isConfigured } from '../../services/geminiService';

// ── Structured Text Response Renderer ─────────────────────────────────────
function MedicineInfoCard({ text }) {
  const sectionDefs = [
    { key: 'MEDICINE NAME', icon: '💊', color: '#3b82f6', bg: 'rgba(59,130,246,0.06)' },
    { key: "WHAT IT'S USED FOR", icon: '🎯', color: '#10b981', bg: 'rgba(16,185,129,0.06)' },
    { key: 'HOW IT WORKS', icon: '⚙️', color: '#8b5cf6', bg: 'rgba(139,92,246,0.06)' },
    { key: 'DOSAGE GUIDANCE (GENERAL)', icon: '📏', color: '#f59e0b', bg: 'rgba(245,158,11,0.06)' },
    { key: 'PRECAUTIONS', icon: '⚠️', color: '#f97316', bg: 'rgba(249,115,22,0.06)' },
    { key: 'POSSIBLE SIDE EFFECTS', icon: '🔴', color: '#ef4444', bg: 'rgba(239,68,68,0.06)' },
    { key: 'SAFETY REMINDER', icon: '🏥', color: '#06b6d4', bg: 'rgba(6,182,212,0.06)' },
  ];

  // Parse sections
  const sections = [];
  const sectionRegex = /\*\*([^*]+)\*\*\n([\s\S]*?)(?=\*\*[^*]+\*\*|$)/g;
  let match;
  while ((match = sectionRegex.exec(text)) !== null) {
    sections.push({ title: match[1].trim(), body: match[2].trim() });
  }

  if (sections.length === 0) {
    return (
      <div style={{ padding: '1.5rem', color: 'var(--color-text-secondary)', lineHeight: 1.8, fontSize: '0.9rem' }}>
        {text.split('\n').map((line, i) => {
          if (line.startsWith('•') || line.startsWith('-')) {
            return <div key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.3rem' }}><span style={{ color: '#3b82f6' }}>•</span><span>{line.replace(/^[•-]\s*/, '')}</span></div>;
          }
          if (line.startsWith('**') && line.endsWith('**')) {
            return <strong key={i} style={{ display: 'block', color: 'var(--color-text-primary)', margin: '0.75rem 0 0.25rem' }}>{line.slice(2, -2)}</strong>;
          }
          return line ? <div key={i}>{line}</div> : <br key={i} />;
        })}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', padding: '1.5rem' }}>
      {sections.map((section, idx) => {
        const def = sectionDefs.find(d => d.key === section.title.toUpperCase()) || { icon: '📋', color: '#64748b', bg: 'rgba(100,116,139,0.06)' };
        return (
          <div key={idx} style={{ background: def.bg, border: `1px solid ${def.color}22`, borderLeft: `4px solid ${def.color}`, borderRadius: 12, padding: '1rem 1.25rem', transition: 'all 0.2s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '1rem' }}>{def.icon}</span>
              <span style={{ fontWeight: 700, fontSize: '0.75rem', color: def.color, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{section.title}</span>
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.75 }}>
              {section.body.split('\n').map((line, li) => {
                if (line.startsWith('•') || line.startsWith('-')) {
                  return (
                    <div key={li} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span style={{ color: def.color, flexShrink: 0, marginTop: '0.2rem' }}>•</span>
                      <span>{line.replace(/^[•-]\s*/, '')}</span>
                    </div>
                  );
                }
                return line ? <div key={li}>{line}</div> : null;
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Image Analysis Results ────────────────────────────────────────────────
function ImageResultCard({ data, imagePreview }) {
  const expiryConfig = {
    VALID: { color: '#10b981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', icon: CheckCircle, label: 'Valid & Safe to Use' },
    EXPIRED: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.35)', icon: AlertTriangle, label: 'EXPIRED — Do Not Use' },
    EXPIRING_SOON: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', icon: Clock, label: 'Expiring Soon' },
    UNCLEAR: { color: '#94a3b8', bg: 'rgba(100,116,139,0.1)', border: 'rgba(100,116,139,0.3)', icon: Info, label: 'Date Unclear — Verify Manually' },
  };
  const cfg = expiryConfig[data.expiryStatus] || expiryConfig.UNCLEAR;
  const ExpiryIcon = cfg.icon;

  const mainFields = [
    { label: 'Medicine Name', value: data.medicineName, icon: Pill, color: '#3b82f6' },
    { label: 'Generic / Active', value: data.genericName, icon: FlaskConical, color: '#8b5cf6' },
    { label: 'Manufacturer', value: data.manufacturer, icon: Package, color: '#06b6d4' },
    { label: 'Batch / Lot No.', value: data.batchNumber, icon: Hash, color: '#f59e0b' },
  ];

  const dateFields = [
    { label: 'Manufacturing Date', value: data.manufacturingDate, icon: '📅' },
    { label: 'Expiry Date', value: data.expiryDate, icon: '⏳' },
    { label: 'Dosage Strength', value: data.dosageStrength, icon: '📏' },
    { label: 'Dosage Form', value: data.dosageForm, icon: '💊' },
    { label: 'Active Ingredients', value: data.activeIngredients, icon: '🧬' },
    { label: 'Storage', value: data.storageInstructions, icon: '🌡️' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Expiry Status Banner */}
      <div style={{ background: cfg.bg, border: `2px solid ${cfg.border}`, borderRadius: 16, padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: `${cfg.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ExpiryIcon size={26} color={cfg.color} />
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.05rem', color: cfg.color, marginBottom: '0.25rem' }}>{cfg.label}</div>
          {data.expiryWarning && <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{data.expiryWarning}</div>}
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>Expiry Date Found: <strong style={{ color: 'var(--color-text-secondary)' }}>{data.expiryDate || 'Not readable'}</strong></div>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>AI Confidence</div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: data.confidence === 'HIGH' ? '#10b981' : data.confidence === 'MEDIUM' ? '#f59e0b' : '#94a3b8' }}>
            {data.confidence || 'MEDIUM'}
          </div>
        </div>
      </div>

      {/* Main info cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        {mainFields.map(({ label, value, icon: Icon, color }) => (
          <div key={label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', marginBottom: '0.375rem' }}>
              <Icon size={14} color={color} />
              <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{label}</span>
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: value && !['Not found', 'N/A', 'Not configured'].includes(value) ? 'var(--color-text-primary)' : 'var(--color-text-muted)' }}>
              {value || 'Not found'}
            </div>
          </div>
        ))}
      </div>

      {/* Date & other fields */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
        {dateFields.map(({ label, value, icon }) => (
          <div key={label} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 10, padding: '0.75rem' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>{icon} {label}</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 500, color: value && !['Not found', 'N/A', 'Not specified', 'Not readable', 'Not configured'].includes(value) ? 'var(--color-text-secondary)' : 'var(--color-text-muted)' }}>
              {value || '—'}
            </div>
          </div>
        ))}
      </div>

      {/* Uses */}
      {data.uses && data.uses !== 'Configure your Gemini API key to enable image analysis.' && (
        <div style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)', borderLeft: '4px solid #3b82f6', borderRadius: 12, padding: '1rem 1.25rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.5rem' }}>🎯 Identified Uses</div>
          <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{data.uses}</div>
        </div>
      )}

      {/* Additional notes */}
      {data.additionalNotes && data.additionalNotes !== 'Not configured' && (
        <div style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.15)', borderRadius: 12, padding: '0.875rem 1.125rem' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', marginBottom: '0.375rem' }}>📝 Additional Notes</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{data.additionalNotes}</div>
        </div>
      )}

      {/* Disclaimer */}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: 10, fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
        <ShieldAlert size={14} color="#f59e0b" style={{ flexShrink: 0, marginTop: 1 }} />
        <span>AI analysis is for informational purposes only. Always verify information on the physical packaging. Consult a pharmacist or doctor before use.</span>
      </div>
    </div>
  );
}

// ── Image Upload Dropzone ─────────────────────────────────────────────────
function ImageUploader({ onImageSelect, imagePreview, onClear }) {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) onImageSelect(acceptedFiles[0]);
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.heic'] },
    maxFiles: 1,
  });

  if (imagePreview) {
    return (
      <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', border: '2px solid rgba(59,130,246,0.3)', background: 'rgba(59,130,246,0.04)' }}>
        <img src={imagePreview} alt="Medicine preview" style={{ width: '100%', maxHeight: 280, objectFit: 'contain', display: 'block', background: 'rgba(0,0,0,0.2)' }} />
        <button
          onClick={onClear}
          style={{ position: 'absolute', top: 8, right: 8, width: 32, height: 32, borderRadius: '50%', background: 'rgba(239,68,68,0.9)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
          id="clear-image-btn"
        >
          <X size={15} />
        </button>
        <div style={{ padding: '0.75rem 1rem', fontSize: '0.8rem', color: 'var(--color-text-muted)', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle size={14} color="#10b981" /> Image ready for analysis
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      style={{
        border: `2px dashed ${isDragActive ? '#3b82f6' : 'rgba(255,255,255,0.12)'}`,
        borderRadius: 16,
        padding: '3rem 2rem',
        textAlign: 'center',
        cursor: 'pointer',
        background: isDragActive ? 'rgba(59,130,246,0.06)' : 'rgba(255,255,255,0.02)',
        transition: 'all 0.2s',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
      }}
      id="dropzone"
    >
      <input {...getInputProps()} id="image-file-input" />
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: isDragActive ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
        <ImagePlus size={28} color={isDragActive ? '#3b82f6' : '#64748b'} />
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: isDragActive ? '#3b82f6' : 'var(--color-text-primary)', marginBottom: '0.375rem' }}>
          {isDragActive ? 'Drop the image here' : 'Upload Medicine Photo'}
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
          Drag & drop or click to select • JPG, PNG, WEBP
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.75rem' }}>
        {['Medicine Strip', 'Bottle Label', 'Medicine Box', 'Blister Pack'].map(t => (
          <span key={t} style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, color: 'var(--color-text-muted)' }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

// ── Main MedicineAI Page ──────────────────────────────────────────────────
export default function MedicineAI() {
  // Text query state
  const [textQuery, setTextQuery] = useState('');
  const [textLoading, setTextLoading] = useState(false);
  const [textResult, setTextResult] = useState(null);
  const [textError, setTextError] = useState(null);

  // Image analysis state
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [imageResult, setImageResult] = useState(null);
  const [imageError, setImageError] = useState(null);

  // Popular medicine suggestions
  const suggestions = [
    'Paracetamol', 'Ibuprofen', 'Amoxicillin', 'Metformin',
    'Aspirin', 'Omeprazole', 'Cetirizine', 'Atorvastatin',
    'Azithromycin', 'Pantoprazole', 'Dolo 650', 'Crocin',
  ];

  // ── Text query handler ────────────────────────────────────────────────
  const handleTextQuery = async (query = textQuery) => {
    if (!query.trim()) return;
    setTextLoading(true);
    setTextError(null);
    setTextResult(null);
    try {
      const result = await askMedicineQuestion(query.trim());
      setTextResult(result);
    } catch (err) {
      setTextError(err.message);
    } finally {
      setTextLoading(false);
    }
  };

  // ── Image analysis handler ────────────────────────────────────────────
  const handleImageAnalysis = async () => {
    if (!imageFile) return;
    setImageLoading(true);
    setImageError(null);
    setImageResult(null);
    try {
      const base64 = await fileToBase64(imageFile);
      const result = await analyzeMedicineImage(base64, imageFile.type);
      setImageResult(result);
    } catch (err) {
      setImageError(err.message);
    } finally {
      setImageLoading(false);
    }
  };

  const handleImageSelect = (file) => {
    setImageFile(file);
    setImageResult(null);
    setImageError(null);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setImageResult(null);
    setImageError(null);
  };

  return (
    <div className="animate-fadeIn">
      {/* Page Header */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.375rem', display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <span style={{ width: 44, height: 44, background: 'linear-gradient(135deg,#ec4899,#8b5cf6)', borderRadius: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <FlaskConical size={22} color="white" />
              </span>
              Medicine AI Analyzer
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
              Ask about any medicine or upload a photo to extract details, check expiry, and get safety information
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.25rem', background: isConfigured ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', border: `1px solid ${isConfigured ? 'rgba(16,185,129,0.25)' : 'rgba(245,158,11,0.25)'}`, borderRadius: 20 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: isConfigured ? '#10b981' : '#f59e0b', animation: 'pulse 1.5s infinite' }} />
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: isConfigured ? '#10b981' : '#f59e0b' }}>
              {isConfigured ? '🤖 Gemini AI Active' : '⚠️ API Key Required'}
            </span>
          </div>
        </div>

        {/* API warning */}
        {!isConfigured && (
          <div style={{ marginTop: '1rem', padding: '0.875rem 1.25rem', background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 12, display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.875rem' }}>
            <AlertTriangle size={18} color="#f59e0b" style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <strong style={{ color: '#f59e0b' }}>Gemini API key not configured.</strong>
              <span style={{ color: 'var(--color-text-muted)', marginLeft: '0.5rem' }}>
                Get a free key at <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" style={{ color: '#60a5fa' }}>aistudio.google.com</a>, then add it to your <code style={{ background: 'rgba(255,255,255,0.06)', padding: '1px 6px', borderRadius: 4, fontSize: '0.82rem' }}>.env</code> file as <code style={{ background: 'rgba(255,255,255,0.06)', padding: '1px 6px', borderRadius: 4, fontSize: '0.82rem' }}>VITE_GEMINI_API_KEY=your_key</code> and restart.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Two-panel layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>

        {/* ── LEFT: Text Query Panel ─────────────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            {/* Panel header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'linear-gradient(135deg,#3b82f6,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Search size={18} color="white" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>Ask About a Medicine</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Type medicine name or your question</div>
              </div>
            </div>

            {/* Search input */}
            <div style={{ display: 'flex', gap: '0.625rem', marginBottom: '1rem' }}>
              <input
                className="form-input"
                style={{ flex: 1 }}
                placeholder='e.g. "What is Paracetamol used for?"'
                value={textQuery}
                onChange={e => setTextQuery(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleTextQuery(); }}
                id="medicine-text-query"
              />
              <button
                className="btn btn-primary"
                style={{ flexShrink: 0, paddingLeft: '1rem', paddingRight: '1rem' }}
                onClick={() => handleTextQuery()}
                disabled={textLoading || !textQuery.trim()}
                id="ask-ai-btn"
              >
                {textLoading ? <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> : <><Sparkles size={16} /> Ask AI</>}
              </button>
            </div>

            {/* Popular suggestions */}
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem', fontWeight: 600 }}>Quick Search</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {suggestions.map(s => (
                  <button
                    key={s}
                    onClick={() => { setTextQuery(s); handleTextQuery(s); }}
                    style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, fontSize: '0.78rem', color: 'var(--color-text-secondary)', cursor: 'pointer', transition: 'all 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.1)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)'; e.currentTarget.style.color = '#60a5fa'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
                    id={`suggestion-${s.toLowerCase().replace(/\s+/g, '-')}`}
                    disabled={textLoading}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result area */}
          {textLoading && (
            <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 1.5s infinite' }}>
                <Sparkles size={24} color="white" />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Gemini AI is thinking...</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Retrieving medicine information</div>
              </div>
            </div>
          )}

          {textError && (
            <div className="card" style={{ padding: '1.25rem', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <AlertTriangle size={20} color="#ef4444" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 600, color: '#f87171', marginBottom: '0.25rem' }}>Error</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{textError}</div>
              </div>
            </div>
          )}

          {textResult && !textLoading && (
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.01)' }}>
                <Activity size={16} color="#3b82f6" />
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>AI Medicine Information</span>
                <button onClick={() => { setTextResult(null); setTextQuery(''); }} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.78rem' }}>
                  <RefreshCw size={13} /> New Query
                </button>
              </div>
              <div style={{ maxHeight: '60vh', overflowY: 'auto' }}>
                <MedicineInfoCard text={textResult} />
              </div>
              {/* Standard disclaimer */}
              <div style={{ padding: '0.875rem 1.5rem', borderTop: '1px solid var(--color-border)', background: 'rgba(239,68,68,0.04)', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                <ShieldAlert size={14} color="#f59e0b" style={{ flexShrink: 0, marginTop: 1 }} />
                <span>This information is general and educational. It does not replace professional medical advice. Always consult a doctor or pharmacist before taking any medicine.</span>
              </div>
            </div>
          )}

          {/* Empty state */}
          {!textResult && !textLoading && !textError && (
            <div className="card" style={{ padding: '2.5rem', textAlign: 'center', background: 'rgba(255,255,255,0.01)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💊</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text-secondary)', marginBottom: '0.375rem' }}>No query yet</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>Search for a medicine above or click a quick suggestion</div>
            </div>
          )}
        </div>

        {/* ── RIGHT: Image Analyzer Panel ───────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            {/* Panel header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'linear-gradient(135deg,#ec4899,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Upload size={18} color="white" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>Medicine Image Analyzer</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Extract details & check expiry from photos</div>
              </div>
            </div>

            <ImageUploader onImageSelect={handleImageSelect} imagePreview={imagePreview} onClear={clearImage} />

            {imagePreview && (
              <button
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '1rem', justifyContent: 'center', gap: '0.625rem' }}
                onClick={handleImageAnalysis}
                disabled={imageLoading}
                id="analyze-btn"
              >
                {imageLoading
                  ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Analyzing with Gemini AI...</>
                  : <><Zap size={16} /> Analyze Medicine</>
                }
              </button>
            )}

            {/* What it extracts */}
            {!imagePreview && (
              <div style={{ marginTop: '1.25rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: 12, border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginBottom: '0.625rem' }}>What AI Extracts</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.375rem' }}>
                  {[
                    ['💊', 'Medicine Name'], ['🧬', 'Generic Name'],
                    ['📅', 'Manufacturing Date'], ['⏳', 'Expiry Date'],
                    ['🔢', 'Batch / Lot No.'], ['📏', 'Dosage Strength'],
                    ['⚠️', 'Expiry Warning'], ['🏭', 'Manufacturer'],
                  ].map(([icon, label]) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                      <span>{icon}</span> {label}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Loading */}
          {imageLoading && (
            <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg,#ec4899,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 1.5s infinite' }}>
                <FlaskConical size={24} color="white" />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Analyzing image...</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Gemini Vision is reading the packaging</div>
              </div>
            </div>
          )}

          {/* Error */}
          {imageError && (
            <div className="card" style={{ padding: '1.25rem', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <AlertTriangle size={20} color="#ef4444" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 600, color: '#f87171', marginBottom: '0.25rem' }}>Analysis Failed</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{imageError}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Try uploading a clearer image with good lighting.</div>
              </div>
            </div>
          )}

          {/* Result */}
          {imageResult && !imageLoading && (
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.01)' }}>
                <Package size={16} color="#ec4899" />
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Analysis Results</span>
                <button onClick={clearImage} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.78rem' }}>
                  <RefreshCw size={13} /> New Image
                </button>
              </div>
              <div style={{ padding: '1.5rem', maxHeight: '65vh', overflowY: 'auto' }}>
                <ImageResultCard data={imageResult} imagePreview={imagePreview} />
              </div>
            </div>
          )}

          {/* Empty state */}
          {!imageResult && !imageLoading && !imageError && (
            <div className="card" style={{ padding: '2.5rem', textAlign: 'center', background: 'rgba(255,255,255,0.01)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📷</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text-secondary)', marginBottom: '0.375rem' }}>No image yet</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>Upload a medicine photo above to extract expiry, batch number, and more</div>
            </div>
          )}
        </div>
      </div>

      {/* Spin animation */}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
