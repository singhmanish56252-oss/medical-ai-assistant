import React, { useState, useRef, useEffect } from 'react';
import {
  Send, Mic, MicOff, Bot, User, RotateCcw, ImagePlus, X,
  AlertTriangle, Pill, Stethoscope, Info, ShieldAlert, Sparkles
} from 'lucide-react';
import { askMedicineQuestion, analyzeMedicineImage, fileToBase64, isConfigured } from '../../services/geminiService';

const quickReplies = [
  { label: '💊 What is Paracetamol used for?', short: 'Paracetamol uses' },
  { label: '⚠️ Side effects of Ibuprofen', short: 'Ibuprofen side effects' },
  { label: '🩸 Metformin for Diabetes', short: 'Metformin for diabetes' },
  { label: '😴 Is Melatonin safe?', short: 'Is Melatonin safe?' },
  { label: '💉 Aspirin precautions', short: 'Aspirin precautions' },
  { label: '🧬 Amoxicillin dosage', short: 'Amoxicillin dosage information' },
];

const welcomeMessage = {
  id: 1,
  role: 'ai',
  type: 'text',
  text: `**Welcome to MedAI Medicine Assistant** 🏥

I'm powered by Google Gemini AI and can help you with:

• **Medicine Information** — uses, how it works, brand names
• **Dosage Guidance** — general dosage information (not a prescription)
• **Precautions** — warnings, contraindications, drug interactions
• **Side Effects** — common and serious side effects to watch for
• **Image Analysis** — upload a medicine photo to extract details

📷 **New!** Click the camera icon to upload a medicine strip, bottle, or box for instant AI analysis including expiry date detection.

⚠️ *Always consult a licensed healthcare professional before taking any medicine.*`,
  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

// ── Parse structured AI response into sections ─────────────────────────────
function parseAIResponse(text) {
  const sections = [];
  const sectionRegex = /\*\*([^*]+)\*\*\n([\s\S]*?)(?=\*\*[^*]+\*\*|$)/g;
  let match;
  let hasStructure = false;

  while ((match = sectionRegex.exec(text)) !== null) {
    hasStructure = true;
    sections.push({ title: match[1].trim(), body: match[2].trim() });
  }

  if (!hasStructure) {
    return null; // Render as plain text
  }
  return sections;
}

function FormattedAIMessage({ text }) {
  const sections = parseAIResponse(text);

  if (!sections) {
    // Plain text fallback
    return (
      <div style={{ lineHeight: 1.7 }}>
        {text.split('\n').map((line, i) => {
          if (line.startsWith('•') || line.startsWith('-')) {
            return (
              <div key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem', paddingLeft: '0.5rem' }}>
                <span style={{ color: 'var(--color-primary-light)', flexShrink: 0 }}>•</span>
                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{line.replace(/^[•-]\s*/, '')}</span>
              </div>
            );
          }
          if (line.startsWith('**') && line.endsWith('**')) {
            return <strong key={i} style={{ display: 'block', color: 'var(--color-text-primary)', marginBottom: '0.25rem', marginTop: '0.5rem' }}>{line.slice(2, -2)}</strong>;
          }
          return line ? <span key={i} style={{ display: 'block', color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginBottom: '0.125rem' }}>{line}</span> : <br key={i} />;
        })}
      </div>
    );
  }

  const sectionIcons = {
    'MEDICINE NAME': '💊',
    'WHAT IT\'S USED FOR': '🎯',
    'HOW IT WORKS': '⚙️',
    'DOSAGE GUIDANCE (GENERAL)': '📏',
    'PRECAUTIONS': '⚠️',
    'POSSIBLE SIDE EFFECTS': '🔴',
    'SAFETY REMINDER': '🏥',
  };

  const sectionColors = {
    'MEDICINE NAME': '#3b82f6',
    'WHAT IT\'S USED FOR': '#10b981',
    'HOW IT WORKS': '#8b5cf6',
    'DOSAGE GUIDANCE (GENERAL)': '#f59e0b',
    'PRECAUTIONS': '#f97316',
    'POSSIBLE SIDE EFFECTS': '#ef4444',
    'SAFETY REMINDER': '#06b6d4',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {sections.map((section, idx) => {
        const key = section.title.toUpperCase();
        const color = sectionColors[key] || '#64748b';
        const icon = sectionIcons[key] || '📋';
        const isSafety = key === 'SAFETY REMINDER';

        return (
          <div
            key={idx}
            style={{
              background: isSafety ? 'rgba(6,182,212,0.08)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${isSafety ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.06)'}`,
              borderLeft: `3px solid ${color}`,
              borderRadius: '10px',
              padding: '0.75rem 1rem',
            }}
          >
            <div style={{ fontWeight: 700, fontSize: '0.75rem', color, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
              <span>{icon}</span> {section.title}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              {section.body.split('\n').map((line, li) => {
                if (line.startsWith('•') || line.startsWith('-')) {
                  return (
                    <div key={li} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <span style={{ color, flexShrink: 0 }}>•</span>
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

// ── Image Analysis Result Card ─────────────────────────────────────────────
function ImageAnalysisCard({ data, imagePreview }) {
  const expiryColors = {
    VALID: { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', color: '#10b981', label: '✅ Valid', icon: '✅' },
    EXPIRED: { bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.35)', color: '#ef4444', label: '🔴 EXPIRED', icon: '🚨' },
    EXPIRING_SOON: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', color: '#f59e0b', label: '⚠️ Expiring Soon', icon: '⚠️' },
    UNCLEAR: { bg: 'rgba(100,116,139,0.1)', border: 'rgba(100,116,139,0.3)', color: '#94a3b8', label: '❓ Unclear', icon: '❓' },
  };

  const status = expiryColors[data.expiryStatus] || expiryColors.UNCLEAR;
  const fields = [
    { label: 'Medicine Name', value: data.medicineName, icon: '💊' },
    { label: 'Generic Name', value: data.genericName, icon: '🧬' },
    { label: 'Manufacturer', value: data.manufacturer, icon: '🏭' },
    { label: 'Batch / Lot No.', value: data.batchNumber, icon: '🔢' },
    { label: 'Dosage Strength', value: data.dosageStrength, icon: '📏' },
    { label: 'Dosage Form', value: data.dosageForm, icon: '💉' },
    { label: 'Mfg. Date', value: data.manufacturingDate, icon: '📅' },
    { label: 'Expiry Date', value: data.expiryDate, icon: '⏳' },
    { label: 'Storage', value: data.storageInstructions, icon: '🌡️' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
        <Pill size={16} color="#3b82f6" />
        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Medicine Image Analysis</span>
        <span style={{ marginLeft: 'auto', fontSize: '0.7rem', padding: '2px 8px', borderRadius: 20, background: data.confidence === 'HIGH' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)', color: data.confidence === 'HIGH' ? '#10b981' : '#f59e0b' }}>
          {data.confidence || 'MEDIUM'} confidence
        </span>
      </div>

      {/* Image thumbnail */}
      {imagePreview && (
        <img src={imagePreview} alt="Analyzed medicine" style={{ width: '100%', maxHeight: 140, objectFit: 'contain', borderRadius: 10, background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.06)' }} />
      )}

      {/* Expiry Status Banner */}
      <div style={{ background: status.bg, border: `1px solid ${status.border}`, borderRadius: 10, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
        <span style={{ fontSize: '1.25rem' }}>{status.icon}</span>
        <div>
          <div style={{ fontWeight: 700, color: status.color, fontSize: '0.85rem' }}>Expiry Status: {status.label}</div>
          {data.expiryWarning && <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: 2 }}>{data.expiryWarning}</div>}
        </div>
      </div>

      {/* Extracted Fields Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
        {fields.map(({ label, value, icon }) => (
          <div key={label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, padding: '0.5rem 0.75rem' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>{icon} {label}</div>
            <div style={{ fontSize: '0.82rem', color: value && value !== 'Not found' && value !== 'N/A' ? 'var(--color-text-primary)' : 'var(--color-text-muted)', fontWeight: 500 }}>
              {value || 'Not found'}
            </div>
          </div>
        ))}
      </div>

      {/* Uses */}
      {data.uses && data.uses !== 'Not configured' && (
        <div style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)', borderLeft: '3px solid #3b82f6', borderRadius: 10, padding: '0.6rem 0.875rem' }}>
          <div style={{ fontSize: '0.7rem', color: '#60a5fa', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>🎯 Uses</div>
          <div style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>{data.uses}</div>
        </div>
      )}

      {/* Safety note */}
      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', display: 'flex', gap: '0.375rem', alignItems: 'flex-start', padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
        <ShieldAlert size={13} style={{ flexShrink: 0, marginTop: 1, color: '#f59e0b' }} />
        <span>AI analysis may not be 100% accurate. Always verify details on the physical packaging and consult a pharmacist.</span>
      </div>
    </div>
  );
}

// ── Main MedChat Component ─────────────────────────────────────────────────
export default function MedChat() {
  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const bottomRef = useRef();
  const inputRef = useRef();
  const fileInputRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const addMessage = (msg) => setMessages(m => [...m, msg]);

  // ── Send text message ───────────────────────────────────────────────────
  const sendMessage = async (text = input) => {
    if (!text.trim()) return;
    setInput('');

    const userMsg = {
      id: Date.now(), role: 'user', type: 'text', text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    addMessage(userMsg);
    setTyping(true);

    try {
      const response = await askMedicineQuestion(text.trim());
      addMessage({
        id: Date.now() + 1, role: 'ai', type: 'text', text: response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } catch (err) {
      addMessage({
        id: Date.now() + 1, role: 'ai', type: 'error',
        text: `❌ ${err.message}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } finally {
      setTyping(false);
    }
  };

  // ── Send image for analysis ─────────────────────────────────────────────
  const sendImageAnalysis = async () => {
    if (!imageFile) return;

    const preview = imagePreview;
    const userMsg = {
      id: Date.now(), role: 'user', type: 'image',
      text: '📷 Analyzing medicine image...',
      imagePreview: preview,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    addMessage(userMsg);
    clearImage();
    setTyping(true);

    try {
      const base64 = await fileToBase64(imageFile);
      const result = await analyzeMedicineImage(base64, imageFile.type);
      addMessage({
        id: Date.now() + 1, role: 'ai', type: 'image-analysis',
        data: result, imagePreview: preview,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } catch (err) {
      addMessage({
        id: Date.now() + 1, role: 'ai', type: 'error',
        text: `❌ ${err.message}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } finally {
      setTyping(false);
    }
  };

  // ── Image selection ─────────────────────────────────────────────────────
  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const clearImage = () => { setImageFile(null); setImagePreview(null); };

  // ── Voice input ─────────────────────────────────────────────────────────
  const toggleListen = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SR();
      recognition.lang = 'en-US';
      recognition.onresult = (e) => { setInput(e.results[0][0].transcript); setListening(false); };
      recognition.onend = () => setListening(false);
      if (!listening) { recognition.start(); setListening(true); }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (imageFile) sendImageAnalysis();
      else sendMessage();
    }
  };

  return (
    <div className="animate-fadeIn" style={{ height: 'calc(100vh - var(--topbar-height) - 4rem)', display: 'flex', flexDirection: 'column' }}>
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={22} color="#8b5cf6" /> AI Medicine Assistant
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
            Powered by Google Gemini — Ask about any medicine or upload an image
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* API status badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: isConfigured ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', border: `1px solid ${isConfigured ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.2)'}`, borderRadius: 20 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: isConfigured ? '#10b981' : '#f59e0b', animation: 'pulse 1.5s infinite' }} />
            <span style={{ fontSize: '0.8rem', color: isConfigured ? '#10b981' : '#f59e0b', fontWeight: 600 }}>
              {isConfigured ? 'Gemini AI Online' : 'API Key Needed'}
            </span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setMessages([welcomeMessage])} id="clear-chat">
            <RotateCcw size={14} /> Clear
          </button>
        </div>
      </div>

      {/* API Key warning banner */}
      {!isConfigured && (
        <div style={{ marginBottom: '1rem', padding: '0.75rem 1rem', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 12, display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
          <AlertTriangle size={18} color="#f59e0b" style={{ flexShrink: 0 }} />
          <div>
            <strong style={{ color: '#f59e0b' }}>API Key not configured.</strong>
            <span style={{ color: 'var(--color-text-muted)', marginLeft: '0.5rem' }}>
              Add your free Gemini API key to <code style={{ background: 'rgba(255,255,255,0.05)', padding: '1px 5px', borderRadius: 4 }}>.env</code> as <code style={{ background: 'rgba(255,255,255,0.05)', padding: '1px 5px', borderRadius: 4 }}>VITE_GEMINI_API_KEY</code> and restart the server.
            </span>
          </div>
        </div>
      )}

      {/* Chat Area */}
      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
        {/* Chat Header */}
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.01)' }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(59,130,246,0.3)' }}>
            <Bot size={22} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>MedAI Assistant</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-success)' }}>● Gemini 1.5 Flash • Always available</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="badge badge-primary">Medicine Info</span>
            <span className="badge badge-success">Image Analysis</span>
            <span className="badge badge-warning">Expiry Check</span>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start', gap: '0.375rem', animation: 'fadeIn 0.3s ease' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', maxWidth: '80%', width: msg.role === 'ai' && msg.type !== 'error' ? '80%' : 'auto' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: msg.role === 'ai' ? 'linear-gradient(135deg,#3b82f6,#8b5cf6)' : 'linear-gradient(135deg,#10b981,#06b6d4)', marginTop: '0.25rem' }}>
                  {msg.role === 'ai' ? <Bot size={16} color="white" /> : <User size={16} color="white" />}
                </div>

                {/* Message bubble */}
                {msg.type === 'image-analysis' ? (
                  <div className="chat-bubble chat-bubble-ai" style={{ flex: 1, maxWidth: '100%' }}>
                    <ImageAnalysisCard data={msg.data} imagePreview={msg.imagePreview} />
                  </div>
                ) : msg.type === 'image' && msg.role === 'user' ? (
                  <div className="chat-bubble chat-bubble-user" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {msg.imagePreview && <img src={msg.imagePreview} alt="Uploaded medicine" style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 8 }} />}
                    <span style={{ fontSize: '0.875rem' }}>{msg.text}</span>
                  </div>
                ) : msg.type === 'error' ? (
                  <div className="chat-bubble chat-bubble-ai" style={{ borderColor: 'rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.06)', color: '#f87171' }}>
                    {msg.text}
                  </div>
                ) : msg.role === 'ai' ? (
                  <div className="chat-bubble chat-bubble-ai" style={{ flex: 1 }}>
                    <FormattedAIMessage text={msg.text} />
                  </div>
                ) : (
                  <div className="chat-bubble chat-bubble-user">{msg.text}</div>
                )}
              </div>
              <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', paddingLeft: msg.role === 'user' ? 0 : '2.5rem', paddingRight: msg.role === 'user' ? '2.5rem' : 0 }}>
                {msg.time}
              </span>
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.625rem' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={16} color="white" />
              </div>
              <div className="chat-bubble chat-bubble-ai" style={{ display: 'flex', gap: '4px', alignItems: 'center', padding: '0.875rem 1.25rem' }}>
                {[0, 1, 2].map(i => (
                  <span key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: '#3b82f6', display: 'inline-block', animation: 'bounce 1s ease infinite', animationDelay: `${i * 0.2}s` }} />
                ))}
                <style>{`@keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-8px)} }`}</style>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Replies */}
        <div style={{ padding: '0.625rem 1.5rem', borderTop: '1px solid var(--color-border)', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {quickReplies.map((q, idx) => (
            <button key={idx} onClick={() => sendMessage(q.short)} className="btn btn-ghost btn-sm" style={{ fontSize: '0.78rem' }} id={`quick-${idx}`} disabled={typing}>
              {q.label}
            </button>
          ))}
        </div>

        {/* Image preview bar */}
        {imagePreview && (
          <div style={{ padding: '0.75rem 1.5rem', borderTop: '1px solid var(--color-border)', background: 'rgba(59,130,246,0.04)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img src={imagePreview} alt="Selected medicine" style={{ width: 56, height: 40, objectFit: 'cover', borderRadius: 8, border: '1px solid rgba(59,130,246,0.3)' }} />
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{imageFile?.name}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>Click "Analyze" or press Enter to analyze</div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem' }}>
              <button className="btn btn-primary btn-sm" onClick={sendImageAnalysis} disabled={typing} id="analyze-image-btn">
                <Stethoscope size={14} /> Analyze Medicine
              </button>
              <button className="btn btn-ghost btn-sm" onClick={clearImage}>
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Input */}
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--color-border)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* Voice */}
          <button
            onClick={toggleListen}
            style={{
              width: 42, height: 42, borderRadius: '50%', border: '1px solid', flexShrink: 0,
              borderColor: listening ? '#10b981' : 'var(--color-border)',
              background: listening ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.04)',
              color: listening ? '#10b981' : 'var(--color-text-muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s', animation: listening ? 'pulse 1s infinite' : 'none',
            }}
            id="voice-input-btn"
            title="Voice input"
          >
            {listening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>

          {/* Image upload */}
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{
              width: 42, height: 42, borderRadius: '50%', border: '1px solid', flexShrink: 0,
              borderColor: imageFile ? '#3b82f6' : 'var(--color-border)',
              background: imageFile ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.04)',
              color: imageFile ? '#3b82f6' : 'var(--color-text-muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
            id="image-upload-btn"
            title="Upload medicine photo"
          >
            <ImagePlus size={18} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleImageSelect}
            id="file-input"
          />

          {/* Text input */}
          <input
            ref={inputRef}
            className="form-input"
            style={{ flex: 1 }}
            placeholder={imageFile ? 'Image selected — press Analyze or Enter' : 'Ask about any medicine (e.g., "What is Paracetamol used for?")'}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            id="chat-input"
            disabled={!!imageFile}
          />

          {/* Send */}
          <button
            className="btn btn-primary"
            style={{ width: 42, height: 42, padding: 0, borderRadius: '50%', flexShrink: 0 }}
            onClick={imageFile ? sendImageAnalysis : () => sendMessage()}
            disabled={(!input.trim() && !imageFile) || typing}
            id="chat-send"
          >
            <Send size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
