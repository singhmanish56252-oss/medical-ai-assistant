import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Globe, MessageSquare, Loader } from 'lucide-react';

const voiceCommands = [
  { trigger: 'blood pressure', response: 'Your latest blood pressure reading is 125 over 78 millimeters of mercury, which is within the normal range.' },
  { trigger: 'blood sugar', response: 'Your fasting blood sugar today is 108 milligrams per deciliter. This is slightly above the normal range of 70 to 100.' },
  { trigger: 'symptoms', response: 'I can help you check your symptoms. Please describe what you are experiencing and I will analyze them.' },
  { trigger: 'medicine', response: 'You have 2 medicines scheduled today. Metformin at 8 AM and Amlodipine at 9 PM. Have you taken your morning medicine?' },
  { trigger: 'appointment', response: 'Your next appointment is with Dr. Priya Sharma, Cardiologist, on June 28th at 11:30 AM.' },
  { trigger: 'help', response: 'I can help you with: checking vitals, medicines, symptoms, appointments, diet advice, and emergency contacts. What would you like to know?' },
];

const languages = [
  { code: 'en-US', label: 'English', flag: '🇺🇸' },
  { code: 'hi-IN', label: 'Hindi', flag: '🇮🇳' },
  { code: 'ta-IN', label: 'Tamil', flag: '🇮🇳' },
  { code: 'es-ES', label: 'Spanish', flag: '🇪🇸' },
  { code: 'fr-FR', label: 'French', flag: '🇫🇷' },
  { code: 'de-DE', label: 'German', flag: '🇩🇪' },
];

const conversationHistory = [
  { role: 'assistant', text: 'Hello! I\'m your MedAI Voice Assistant. Ask me about your health, medicines, or appointments.' },
];

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [conversation, setConversation] = useState(conversationHistory);
  const [language, setLanguage] = useState('en-US');
  const [muted, setMuted] = useState(false);
  const [waves, setWaves] = useState([]);

  useEffect(() => {
    if (listening) {
      const interval = setInterval(() => {
        setWaves(Array.from({ length: 20 }, () => Math.random() * 100));
      }, 100);
      return () => clearInterval(interval);
    } else {
      setWaves([]);
    }
  }, [listening]);

  const getResponse = (text) => {
    const lower = text.toLowerCase();
    const match = voiceCommands.find(c => lower.includes(c.trigger));
    return match?.response || `I heard: "${text}". I can help with health queries, vitals, medicines, and appointments. Could you rephrase your question?`;
  };

  const speak = (text) => {
    if (muted || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const msg = 'Voice recognition is not supported in this browser. Please use Chrome for voice features.';
      setConversation(c => [...c, { role: 'system', text: msg }]);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => { setListening(true); setTranscript(''); };
    recognition.onresult = (e) => {
      const t = Array.from(e.results).map(r => r[0].transcript).join('');
      setTranscript(t);
    };
    recognition.onend = async () => {
      setListening(false);
      if (transcript) {
        setConversation(c => [...c, { role: 'user', text: transcript }]);
        await new Promise(r => setTimeout(r, 500));
        const response = getResponse(transcript);
        setConversation(c => [...c, { role: 'assistant', text: response }]);
        speak(response);
        setTranscript('');
      }
    };
    recognition.onerror = () => { setListening(false); };
    recognition.start();
  };

  const stopListening = () => {
    setListening(false);
  };

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <h1>AI Voice Assistant</h1>
        <p>Speech-to-text health assistant with multilingual support</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start', gap: '1.5rem' }}>
        {/* Voice Interface */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
            {/* Status */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.375rem 1rem', borderRadius: 20, background: listening ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${listening ? 'rgba(16,185,129,0.4)' : 'var(--color-border)'}`, fontSize: '0.8rem', fontWeight: 600, color: listening ? '#10b981' : 'var(--color-text-muted)', transition: 'all 0.3s' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: listening ? '#10b981' : 'var(--color-text-muted)', animation: listening ? 'pulse 1s infinite' : 'none' }} />
                {listening ? 'Listening...' : speaking ? 'Speaking...' : 'Ready'}
              </div>
            </div>

            {/* Main Mic Button */}
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '2rem' }}>
              {/* Ripple effects when listening */}
              {listening && [1, 2, 3].map(i => (
                <div key={i} style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%,-50%)',
                  width: 100 + i * 40, height: 100 + i * 40,
                  borderRadius: '50%',
                  border: '2px solid rgba(16,185,129,0.3)',
                  animation: `ripple 1.5s ease-in-out ${i * 0.3}s infinite`,
                }} />
              ))}
              <style>{`@keyframes ripple { 0%{transform:translate(-50%,-50%) scale(1);opacity:1} 100%{transform:translate(-50%,-50%) scale(1.4);opacity:0} }`}</style>

              <button
                onClick={listening ? stopListening : startListening}
                style={{
                  width: 100, height: 100, borderRadius: '50%',
                  background: listening ? 'linear-gradient(135deg,#10b981,#059669)' : speaking ? 'linear-gradient(135deg,#8b5cf6,#6d28d9)' : 'linear-gradient(135deg,#3b82f6,#06b6d4)',
                  border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: listening ? '0 0 40px rgba(16,185,129,0.4)' : '0 0 40px rgba(59,130,246,0.3)',
                  transition: 'all 0.3s', position: 'relative', zIndex: 10,
                }}
                id="voice-main-btn"
              >
                {listening ? <MicOff size={40} color="white" /> : speaking ? <Volume2 size={40} color="white" /> : <Mic size={40} color="white" />}
              </button>
            </div>

            {/* Waveform */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, height: 50, marginBottom: '1.5rem' }}>
              {listening ? waves.map((h, i) => (
                <div key={i} style={{ width: 3, height: `${Math.max(4, h * 0.5)}px`, borderRadius: 2, background: `hsl(${160 + i * 3}, 70%, 60%)`, transition: 'height 0.1s ease' }} />
              )) : Array.from({ length: 20 }, (_, i) => (
                <div key={i} style={{ width: 3, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.15)' }} />
              ))}
            </div>

            {/* Live transcript */}
            {transcript && (
              <div style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: 12, padding: '0.875rem', marginBottom: '1rem', fontSize: '0.875rem', color: 'var(--color-text-primary)', fontStyle: 'italic' }}>
                "{transcript}"
              </div>
            )}

            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              {listening ? 'Speak now... Click to stop.' : 'Click the microphone to start speaking'}
            </div>
          </div>

          {/* Controls */}
          <div className="card">
            <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>Settings</h3>
            <div className="form-group">
              <label className="form-label">Language</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                {languages.map(l => (
                  <button key={l.code} onClick={() => setLanguage(l.code)}
                    style={{
                      padding: '0.5rem', borderRadius: 8, border: '1px solid',
                      borderColor: language === l.code ? '#3b82f6' : 'var(--color-border)',
                      background: language === l.code ? 'rgba(59,130,246,0.1)' : 'transparent',
                      cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600,
                      color: language === l.code ? '#60a5fa' : 'var(--color-text-muted)',
                      fontFamily: 'var(--font-primary)', transition: 'all 0.2s',
                    }}
                    id={`lang-${l.code}`}
                  >
                    {l.flag} {l.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Text-to-Speech</span>
              <button
                onClick={() => setMuted(!muted)}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0.875rem', borderRadius: 20, border: '1px solid', borderColor: muted ? 'rgba(239,68,68,0.4)' : 'var(--color-border)', background: muted ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.04)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, color: muted ? '#f87171' : 'var(--color-text-muted)', fontFamily: 'var(--font-primary)' }}
                id="toggle-tts"
              >
                {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                {muted ? 'Muted' : 'On'}
              </button>
            </div>
          </div>
        </div>

        {/* Conversation History */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: 580 }}>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MessageSquare size={18} color="var(--color-primary-light)" /> Conversation
          </div>
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {conversation.map((msg, i) => (
              <div key={i} style={{
                display: 'flex', flexDirection: 'column',
                alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start',
                animation: 'fadeIn 0.3s ease',
              }}>
                <div style={{
                  maxWidth: '80%', padding: '0.75rem 1rem', borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  background: msg.role === 'user' ? 'linear-gradient(135deg,#3b82f6,#06b6d4)' : msg.role === 'system' ? 'rgba(245,158,11,0.1)' : 'var(--color-bg-card)',
                  border: msg.role === 'assistant' ? '1px solid var(--color-border)' : msg.role === 'system' ? '1px solid rgba(245,158,11,0.3)' : 'none',
                  fontSize: '0.875rem', lineHeight: 1.5,
                  color: msg.role === 'user' ? 'white' : msg.role === 'system' ? '#fbbf24' : 'var(--color-text-primary)',
                }}>
                  {msg.text}
                </div>
                <div style={{ fontSize: '0.68rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                  {msg.role === 'user' ? 'You' : msg.role === 'system' ? '⚠ System' : '🤖 MedAI'}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Voice Commands */}
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: '1rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Quick Commands</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
              {['Blood pressure', 'Blood sugar', 'Medicine reminder', 'My symptoms', 'Next appointment'].map(cmd => (
                <button key={cmd} className="btn btn-ghost btn-sm" style={{ fontSize: '0.72rem' }}
                  onClick={() => {
                    setConversation(c => [...c, { role: 'user', text: cmd }]);
                    setTimeout(() => {
                      const response = getResponse(cmd);
                      setConversation(c => [...c, { role: 'assistant', text: response }]);
                      speak(response);
                    }, 500);
                  }}
                  id={`voice-cmd-${cmd.replace(/ /g, '-')}`}
                >{cmd}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
