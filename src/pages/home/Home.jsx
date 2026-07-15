import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Heart, Shield, Brain, FileText, Pill, BarChart3, Mic,
  Activity, ArrowRight, Sparkles, CheckCircle2, Clock, Users,
  Star, ChevronRight, AlertCircle, HelpCircle, Lock, Info, Plus, ChevronDown
} from 'lucide-react';

const mockSymptomScenarios = {
  headache: {
    symptom: "Severe Throbbing Headache",
    condition: "Migraine / Tension Headache",
    severity: "Medium",
    color: "#f59e0b",
    factors: "Stress, lack of sleep, dehydration",
    triage: "Rest in a dark room. Keep hydrated. If it persists for more than 48 hours or is accompanied by fever, consult a physician.",
    accuracy: "89%"
  },
  cough: {
    symptom: "Dry Cough & Sore Throat",
    condition: "Acute Bronchitis / Viral Infection",
    severity: "Low",
    color: "#10b981",
    factors: "Seasonal changes, viral exposure",
    triage: "Warm liquids, honey, and throat lozenges. Monitor temperature. Avoid throat irritants.",
    accuracy: "92%"
  },
  fatigue: {
    symptom: "Chronic Fatigue & Body Aches",
    condition: "Vitamin Deficiency / Physical Overexertion",
    severity: "Low",
    color: "#10b981",
    factors: "Inadequate sleep, diet imbalance",
    triage: "Ensure 7-8 hours of sleep. Supplement with Vitamin D/B12 (consult a pharmacist). Schedule a routine blood panel.",
    accuracy: "87%"
  },
  chestpain: {
    symptom: "Chest Tightness & Shortness of Breath",
    condition: "Cardiovascular Assessment Needed",
    severity: "Critical",
    color: "#ef4444",
    factors: "Elevated heart rate, potential cardiac stress",
    triage: "IMPORTANT: Seek immediate medical attention. Call emergency services or go to the nearest emergency room.",
    accuracy: "95%"
  },
  jointpain: {
    symptom: "Stiff Knee Joints in the Morning",
    condition: "Early Osteoarthritis / Rheumatoid Inflammation",
    severity: "Medium",
    color: "#f59e0b",
    factors: "Age, repetitive strain, cold weather",
    triage: "Low-impact exercise (swimming/cycling). Use warm compress. Avoid sudden heavy loading on joints.",
    accuracy: "85%"
  }
};

const faqData = [
  {
    q: "How accurate is the MedAI diagnostic triage engine?",
    a: "Our differential triage systems operate on trained clinical datasets and yield a 91.4% classification score (Class-A benchmarking). It acts as a safety routing assistant, not a doctor. Critical symptoms are routed instantly to emergency guidance."
  },
  {
    q: "Is my health data secure and HIPAA compliant?",
    a: "Yes. All data transmissions are encrypted using AES-256 standard. MedAI is built using isolated databases to meet HIPAA compliance rules and GDPR patient privacy metrics. We never sell patient profiles."
  },
  {
    q: "Can this AI prescribe medications directly?",
    a: "No. MedAI provides clinical advice and parses drug ingredients to look for drug-drug interactions. It does not prescribe medications. All decisions must be authorized by a licensed practitioner."
  },
  {
    q: "How does the Disease Risk Predictor compute indexes?",
    a: "The Disease Risk models use standard medical research equations (such as the Framingham Heart Study parameters and HbA1c threshold matrices) to estimate statistical percentages based on your biometric variables."
  }
];

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Tab state for the clinical sandbox: 'symptoms' or 'risk'
  const [sandboxTab, setSandboxTab] = useState('symptoms');

  // Symptom checker simulator states
  const [chatStep, setChatStep] = useState(0); // 0: idle, 1: duration, 2: secondary, 3: analyzing, 4: results
  const [chatSymptom, setChatSymptom] = useState(null);
  const [chatDuration, setChatDuration] = useState(null);
  const [chatSecondary, setChatSecondary] = useState(null);
  const [chatResult, setChatResult] = useState(null);

  // Disease Risk Predictor slider states
  const [bpSystolic, setBpSystolic] = useState(120);
  const [hba1c, setHba1c] = useState(5.7);
  const [patientAge, setPatientAge] = useState(45);

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState(null);

  // Interactive functions for Chat Simulator
  const handleStartChat = (key) => {
    setChatSymptom(key);
    setChatDuration(null);
    setChatSecondary(null);
    setChatResult(null);
    setChatStep(1); // Go to step 1 (asking duration)
  };

  const selectDuration = (val) => {
    setChatDuration(val);
    setChatStep(2); // Go to step 2 (secondary options)
  };

  const selectSecondary = (val) => {
    setChatSecondary(val);
    setChatStep(3); // Analyzing spinner
    setTimeout(() => {
      // Build tailored triage results based on responses
      const base = mockSymptomScenarios[chatSymptom];
      let updatedTriage = base.triage;
      let finalSeverity = base.severity;
      let finalColor = base.color;

      if (val.includes("Severe") || val.includes("radiating") || val.includes("Fever")) {
        finalSeverity = "Critical";
        finalColor = "#ef4444";
        updatedTriage = "ALERT: Accompanying red-flag factors present. " + base.triage;
      }

      setChatResult({
        ...base,
        severity: finalSeverity,
        color: finalColor,
        triage: updatedTriage,
        duration: chatDuration,
        accompanying: val
      });
      setChatStep(4); // Show final card
    }, 1200);
  };

  // Live Risk Calculators
  const calculateCardioRisk = () => {
    let risk = 10;
    if (bpSystolic > 120) risk += (bpSystolic - 120) * 0.8;
    if (bpSystolic < 110) risk -= (110 - bpSystolic) * 0.15;
    if (patientAge > 30) risk += (patientAge - 30) * 0.35;
    if (hba1c > 6.0) risk += (hba1c - 6.0) * 5;
    return Math.max(5, Math.min(95, Math.round(risk)));
  };

  const calculateDiabetesRisk = () => {
    let risk = 5;
    if (hba1c > 4.5) risk += (hba1c - 4.5) * 11.5;
    if (patientAge > 40) risk += (patientAge - 40) * 0.45;
    if (bpSystolic > 130) risk += (bpSystolic - 130) * 0.12;
    return Math.max(2, Math.min(98, Math.round(risk)));
  };

  const getRiskColor = (percent) => {
    if (percent < 30) return "#10b981"; // green
    if (percent < 60) return "#f59e0b"; // yellow
    return "#ef4444"; // red
  };

  const getRiskText = (percent) => {
    if (percent < 30) return { label: "Optimal / Low Risk", advice: "Maintain current diet and regular cardiovascular activity." };
    if (percent < 60) return { label: "Moderate Risk Index", advice: "Schedule clinical screening. Reduce sodium intake and monitor HbA1c trends." };
    return { label: "High Triage Risk Level", advice: "Immediate medical advisory review suggested. Lifestyle clinical intervention required." };
  };

  const cardioRiskPercent = calculateCardioRisk();
  const diabetesRiskPercent = calculateDiabetesRisk();
  const activeAdvice = getRiskText(Math.max(cardioRiskPercent, diabetesRiskPercent));

  const handleCTAClick = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="home-container" style={{ background: '#020617', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* Dynamic Glow Overlays */}
      <div style={{ position: 'absolute', top: '-10%', left: '5%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.15)', filter: 'blur(100px)', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '25%', right: '5%', width: '450px', height: '450px', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.12)', filter: 'blur(120px)', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '15%', left: '10%', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.08)', filter: 'blur(130px)', zIndex: 0, pointerEvents: 'none' }} />

      {/* HEADER NAVBAR */}
      <header className="home-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(59,130,246,0.3)' }}>
            <Heart size={22} color="white" />
          </div>
          <div>
            <span style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: 'Outfit', background: 'linear-gradient(135deg, #ffffff, #e2e8f0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '0.5px' }}>MedAI</span>
          </div>
        </div>

        <nav className="home-nav-links">
          <a href="#features">AI Modules</a>
          <a href="#sandbox">Clinical Sandbox</a>
          <a href="#compliance">Security & Safety</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div>
          {user ? (
            <button className="btn btn-primary" onClick={() => navigate('/dashboard')} id="nav-dashboard-btn" style={{ gap: '0.5rem', display: 'flex', alignItems: 'center' }}>
              Go to Dashboard <ArrowRight size={16} />
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button className="btn btn-ghost" onClick={() => navigate('/login')} id="nav-login-btn">Sign In</button>
              <button className="btn btn-primary" onClick={() => navigate('/register')} id="nav-register-btn">Get Started</button>
            </div>
          )}
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-badge">
             <Sparkles size={13} color="#06b6d4" />
             <span>Clinical-Grade AI Medical Assistance</span>
          </div>
          <h1 className="hero-title">
            AI-Powered Healthcare.<br />
            <span className="gradient-text">Real-Time. Secure. Personalized.</span>
          </h1>
          <p className="hero-subtitle">
            Instantly run clinical intake flows, estimate critical cardiometabolic risk indexes, parse medical reports, and receive 24/7 guided emergency support.
          </p>

          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginTop: '1rem', zIndex: 10 }}>
            <button className="btn btn-primary btn-lg glow-primary" onClick={handleCTAClick} id="hero-primary-cta">
              {user ? 'Open Dashboard' : 'Explore Platform Now'} <ArrowRight size={20} />
            </button>
            <a href="#sandbox" className="btn btn-secondary btn-lg" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              Try Sandbox Tools
            </a>
          </div>

          {/* AI Status Beacon */}
          <div className="hero-status-beacon card-glass">
            <span className="status-dot-pulse" />
            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              MedAI Diagnostic Node: <strong style={{ color: '#10b981' }}>ONLINE</strong> (Latency 180ms)
            </span>
          </div>
        </div>

        {/* Hero Visual Area with realistic app image */}
        <div className="hero-visual">
          <div className="visual-container">
            <img src="/assets/medical_ai_hero_realistic.png" alt="Realistic Medical UI Dashboard" className="hero-image" />
            <div className="image-overlay-glow" />
            
            {/* Embedded Live Badges */}
            <div className="live-badge-card card-glass animate-float-card" style={{ top: '8%', left: '-8%' }}>
              <div className="pulse-circle-container">
                <Activity size={18} color="#10b981" />
              </div>
              <div>
                <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Live Vitals Feed</div>
                <div className="ekg-container" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'white' }}>72 bpm</span>
                  <svg width="60" height="20" viewBox="0 0 60 20" className="heart-wave-svg">
                    <path d="M0,10 H20 L23,2 L27,18 L31,10 H60" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="live-badge-card card-glass animate-float-card-delay" style={{ bottom: '12%', right: '-8%' }}>
              <div className="badge-spark-wrap">
                <Brain size={18} color="#06b6d4" />
              </div>
              <div>
                <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Diagnostic Score</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'white' }}>91.4% Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS ROW */}
      <section className="home-metrics" id="stats">
        {[
          { icon: Brain, title: "500K+", desc: "Diagnostic Checks Run", color: "#3b82f6" },
          { icon: Shield, title: "HIPAA", desc: "Data Storage Compliant", color: "#10b981" },
          { icon: Clock, title: "2.3 Min", desc: "Average Consultation", color: "#f59e0b" },
          { icon: Users, title: "99.99%", desc: "Cloud Service Uptime", color: "#8b5cf6" },
        ].map((m, idx) => (
          <div key={idx} className="metric-box">
            <div className="metric-icon-wrap" style={{ backgroundColor: `${m.color}15`, border: `1px solid ${m.color}25` }}>
              <m.icon size={22} color={m.color} />
            </div>
            <div>
              <div className="metric-title" style={{ color: m.color }}>{m.title}</div>
              <div className="metric-desc">{m.desc}</div>
            </div>
          </div>
        ))}
      </section>

      {/* TRUST AND COMPLIANCE BADGES */}
      <section className="trust-ribbon" id="compliance">
        <div className="trust-container">
          <div className="trust-title">SECURE CLINICAL FRAMEWORK</div>
          <div className="trust-grid">
            <div className="trust-badge-item">
              <Lock size={15} color="#3b82f6" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="trust-badge-item">
              <Shield size={15} color="#10b981" />
              <span>GDPR Certified</span>
            </div>
            <div className="trust-badge-item">
              <CheckCircle2 size={15} color="#8b5cf6" />
              <span>HL7 Medical Standards</span>
            </div>
            <div className="trust-badge-item">
              <Star size={15} color="#f59e0b" />
              <span>AES-256 Encrypted</span>
            </div>
          </div>
        </div>
      </section>

      {/* PLAYGROUND SANDBOX SECTION */}
      <section className="home-demo-section" id="sandbox">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="badge badge-accent" style={{ marginBottom: '0.5rem' }}>Interactive Clinical Sandbox</span>
          <h2 style={{ fontSize: '2.25rem', color: 'white', fontFamily: 'Outfit' }}>Simulate MedAI Intake & Risks</h2>
          <p style={{ maxWidth: '650px', margin: '0.5rem auto 0', color: '#94a3b8' }}>
            Experience our twin medical assessment systems. Toggle below to try our conversational symptom checklist or run the dynamic disease predictor.
          </p>
        </div>

        <div className="sandbox-wrapper card-glass">
          {/* Tab Selection */}
          <div className="sandbox-tabs">
            <button 
              className={`sandbox-tab-btn ${sandboxTab === 'symptoms' ? 'active' : ''}`}
              onClick={() => setSandboxTab('symptoms')}
            >
              <Activity size={18} />
              Symptom Intake Simulator
            </button>
            <button 
              className={`sandbox-tab-btn ${sandboxTab === 'risk' ? 'active' : ''}`}
              onClick={() => setSandboxTab('risk')}
            >
              <Brain size={18} />
              Interactive Disease Risk Sliders
            </button>
          </div>

          <div className="sandbox-content-area">
            
            {/* SYMPTOM INTAKE TAB */}
            {sandboxTab === 'symptoms' && (
              <div className="symptom-tab-wrapper">
                <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '2rem' }} className="grid-mobile-1">
                  
                  {/* Left Option List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h4 style={{ fontSize: '1.05rem', color: 'white', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.5rem' }}>
                      Choose Clinical Symptom:
                    </h4>
                    <div className="symptom-select-buttons">
                      {[
                        { label: "🤕 Throbbing Headache", key: "headache" },
                        { label: "💨 Persistent Cough", key: "cough" },
                        { label: "💤 Chronic Fatigue", key: "fatigue" },
                        { label: "⚡ Sharp Chest Pain", key: "chestpain" },
                        { label: "🦴 Morning Joint Stiffness", key: "jointpain" }
                      ].map(item => (
                        <button
                          key={item.key}
                          onClick={() => handleStartChat(item.key)}
                          className={`symptom-item-btn ${chatSymptom === item.key ? 'active' : ''}`}
                          id={`symptom-btn-${item.key}`}
                        >
                          <span>{item.label}</span>
                          <ChevronRight size={16} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Chat Terminal */}
                  <div className="chat-terminal-box">
                    {chatStep === 0 && (
                      <div className="terminal-placeholder">
                        <Activity size={40} className="pulse-slow" style={{ opacity: 0.3, color: '#3b82f6', marginBottom: '0.75rem' }} />
                        <span style={{ fontSize: '0.875rem', color: '#64748b' }}>Select a symptom on the left to begin medical intake.</span>
                      </div>
                    )}

                    {chatStep >= 1 && (
                      <div className="chat-bubbles-container">
                        
                        {/* Bubble 1: AI Prompt */}
                        <div className="chat-bubble ai">
                          <div className="bubble-sender">MedAI Assistant</div>
                          <div className="bubble-text">
                            Intake analysis started for: <strong>{mockSymptomScenarios[chatSymptom].symptom}</strong>. <br />
                            How long have you been experiencing this symptom?
                          </div>
                        </div>

                        {/* Bubble 2: User Answer or Question selection */}
                        {chatStep === 1 && (
                          <div className="chat-options-group">
                            <button className="chat-opt-btn" onClick={() => selectDuration("Less than 24 Hours")}>Less than 24 hours</button>
                            <button className="chat-opt-btn" onClick={() => selectDuration("2-3 Days")}>2 - 3 Days</button>
                            <button className="chat-opt-btn" onClick={() => selectDuration("Over 1 Week")}>Over a week</button>
                          </div>
                        )}

                        {chatStep >= 2 && (
                          <>
                            <div className="chat-bubble user">
                              <div className="bubble-text">{chatDuration}</div>
                            </div>
                            
                            <div className="chat-bubble ai" style={{ marginTop: '0.5rem' }}>
                              <div className="bubble-sender">MedAI Assistant</div>
                              <div className="bubble-text">
                                Understood. Are you experiencing any accompanying factors or indicators?
                              </div>
                            </div>
                          </>
                        )}

                        {chatStep === 2 && (
                          <div className="chat-options-group">
                            {chatSymptom === 'headache' && (
                              <>
                                <button className="chat-opt-btn danger-hover" onClick={() => selectSecondary("Severe Nausea & Light Sensitivity")}>Severe Nausea & Light Sensitivity</button>
                                <button className="chat-opt-btn" onClick={() => selectSecondary("Mild Stress / Fatigue only")}>Mild Stress or Dehydration</button>
                              </>
                            )}
                            {chatSymptom === 'cough' && (
                              <>
                                <button className="chat-opt-btn danger-hover" onClick={() => selectSecondary("High Fever and Shortness of breath")}>High Fever and Shortness of breath</button>
                                <button className="chat-opt-btn" onClick={() => selectSecondary("Slight runny nose and sneezing")}>Slight runny nose and sneezing</button>
                              </>
                            )}
                            {chatSymptom === 'fatigue' && (
                              <>
                                <button className="chat-opt-btn danger-hover" onClick={() => selectSecondary("Severe weight loss and joint aches")}>Severe weight loss and joint aches</button>
                                <button className="chat-opt-btn" onClick={() => selectSecondary("Inadequate sleep patterns")}>Inadequate sleep patterns</button>
                              </>
                            )}
                            {chatSymptom === 'chestpain' && (
                              <>
                                <button className="chat-opt-btn danger-hover" onClick={() => selectSecondary("Pain radiating to left arm & shoulder")}>Pain radiating to left arm & shoulder</button>
                                <button className="chat-opt-btn" onClick={() => selectSecondary("Mild chest burn after eating")}>Mild heartburn after eating</button>
                              </>
                            )}
                            {chatSymptom === 'jointpain' && (
                              <>
                                <button className="chat-opt-btn danger-hover" onClick={() => selectSecondary("Swelling, redness, & warm joints")}>Swelling, redness, & warm joints</button>
                                <button className="chat-opt-btn" onClick={() => selectSecondary("Mild morning stiffness only")}>Mild morning stiffness only</button>
                              </>
                            )}
                          </div>
                        )}

                        {chatStep === 3 && (
                          <div className="chat-loading-spinner-box">
                            <div className="simulating-spinner" />
                            <span style={{ fontSize: '0.8rem', color: '#06b6d4', fontWeight: 600 }}>PARSING NEURAL DIFFERENTIAL DIAGNOSIS...</span>
                          </div>
                        )}

                        {chatStep === 4 && chatResult && (
                          <>
                            <div className="chat-bubble user">
                              <div className="bubble-text">{chatSecondary}</div>
                            </div>

                            <div className="triage-result-card animate-fadeIn">
                              <div className="triage-card-header">
                                <div>
                                  <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: '#94a3b8', fontWeight: 800 }}>Triage Output</div>
                                  <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', fontFamily: 'Outfit' }}>{chatResult.condition}</h4>
                                </div>
                                <span className="triage-badge" style={{ backgroundColor: `${chatResult.color}18`, color: chatResult.color, border: `1px solid ${chatResult.color}35` }}>
                                  {chatResult.severity}
                                </span>
                              </div>

                              <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '1rem', marginTop: '1rem' }} className="grid-mobile-1">
                                <div>
                                  <div className="info-sub-label"><Brain size={13} color="#06b6d4" /> Factors</div>
                                  <div style={{ fontSize: '0.8rem', color: 'white' }}>{chatResult.factors}</div>
                                </div>
                                <div>
                                  <div className="info-sub-label"><CheckCircle2 size={13} color="#10b981" /> Confidence</div>
                                  <div style={{ fontSize: '0.8rem', color: 'white' }}>{chatResult.accuracy}</div>
                                </div>
                              </div>

                              <div className="triage-advice-box" style={{ marginTop: '1rem', borderLeft: `3px solid ${chatResult.color}` }}>
                                <div className="info-sub-label"><Shield size={13} color={chatResult.color} /> Clinical Action Recommendation</div>
                                <p style={{ fontSize: '0.825rem', color: '#cbd5e1', lineHeight: '1.4', marginTop: '0.2rem' }}>{chatResult.triage}</p>
                              </div>

                              {chatResult.severity === 'Critical' && (
                                <div className="emergency-flash-box animate-pulse">
                                  <AlertCircle size={16} color="#ef4444" style={{ flexShrink: 0 }} />
                                  <span style={{ fontSize: '0.75rem', color: '#fca5a5' }}>
                                    <strong>Immediate Action:</strong> Seek medical emergency services immediately or head to the nearest clinic.
                                  </span>
                                </div>
                              )}

                              <div className="triage-action-row" style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end' }}>
                                <button className="btn btn-secondary btn-sm" onClick={() => handleStartChat(chatSymptom)}>Reset Check</button>
                                <button className="btn btn-primary btn-sm" onClick={handleCTAClick} id="triage-consult-btn">
                                  Intake Consultation <ChevronRight size={14} />
                                </button>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* DISEASE RISK TAB */}
            {sandboxTab === 'risk' && (
              <div className="risk-tab-wrapper animate-fadeIn">
                <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: '2.5rem' }} className="grid-mobile-1">
                  
                  {/* Left Sliders */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <h4 style={{ fontSize: '1.05rem', color: 'white', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.5rem', marginBottom: '0.25rem' }}>
                      Adjust Patient Parameters:
                    </h4>

                    {/* Age */}
                    <div className="slider-group">
                      <div className="slider-label-row">
                        <span>Patient Age</span>
                        <strong style={{ color: '#3b82f6' }}>{patientAge} Years</strong>
                      </div>
                      <input 
                        type="range" 
                        min="18" 
                        max="85" 
                        value={patientAge} 
                        onChange={(e) => setPatientAge(parseInt(e.target.value))} 
                        className="slider-bar"
                      />
                      <div className="slider-limits">
                        <span>18 Yr</span>
                        <span>85 Yr</span>
                      </div>
                    </div>

                    {/* Systolic BP */}
                    <div className="slider-group">
                      <div className="slider-label-row">
                        <span>Systolic Blood Pressure</span>
                        <strong style={{ color: '#ef4444' }}>{bpSystolic} mmHg</strong>
                      </div>
                      <input 
                        type="range" 
                        min="90" 
                        max="190" 
                        value={bpSystolic} 
                        onChange={(e) => setBpSystolic(parseInt(e.target.value))} 
                        className="slider-bar"
                      />
                      <div className="slider-limits">
                        <span>90 mmHg (Low)</span>
                        <span>190 mmHg (High)</span>
                      </div>
                    </div>

                    {/* HbA1c */}
                    <div className="slider-group">
                      <div className="slider-label-row">
                        <span>Average Blood Sugar (HbA1c)</span>
                        <strong style={{ color: '#06b6d4' }}>{hba1c.toFixed(1)}%</strong>
                      </div>
                      <input 
                        type="range" 
                        min="4.0" 
                        max="12.0" 
                        step="0.1"
                        value={hba1c} 
                        onChange={(e) => setHba1c(parseFloat(e.target.value))} 
                        className="slider-bar"
                      />
                      <div className="slider-limits">
                        <span>4.0% (Optimal)</span>
                        <span>12.0% (Critical)</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Gauge Outputs */}
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div className="gauges-flex-row">
                      
                      {/* Gauge 1 */}
                      <div className="risk-gauge-box">
                        <div className="circular-gauge-container">
                          <svg width="100" height="100" className="circular-gauge-svg">
                            <circle 
                              cx="50" 
                              cy="50" 
                              r="40" 
                              className="gauge-bg-circle"
                            />
                            <circle 
                              cx="50" 
                              cy="50" 
                              r="40" 
                              className="gauge-progress-circle"
                              style={{
                                stroke: getRiskColor(cardioRiskPercent),
                                strokeDasharray: 251.3,
                                strokeDashoffset: 251.3 - (cardioRiskPercent / 100) * 251.3
                              }}
                            />
                          </svg>
                          <div className="gauge-overlay-text">
                            <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'white', fontFamily: 'Outfit' }}>{cardioRiskPercent}%</span>
                            <span style={{ fontSize: '0.55rem', color: '#94a3b8', textTransform: 'uppercase' }}>Cardio</span>
                          </div>
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'white', marginTop: '0.5rem', textAlign: 'center' }}>Cardiovascular Index</div>
                      </div>

                      {/* Gauge 2 */}
                      <div className="risk-gauge-box">
                        <div className="circular-gauge-container">
                          <svg width="100" height="100" className="circular-gauge-svg">
                            <circle 
                              cx="50" 
                              cy="50" 
                              r="40" 
                              className="gauge-bg-circle"
                            />
                            <circle 
                              cx="50" 
                              cy="50" 
                              r="40" 
                              className="gauge-progress-circle"
                              style={{
                                stroke: getRiskColor(diabetesRiskPercent),
                                strokeDasharray: 251.3,
                                strokeDashoffset: 251.3 - (diabetesRiskPercent / 100) * 251.3
                              }}
                            />
                          </svg>
                          <div className="gauge-overlay-text">
                            <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'white', fontFamily: 'Outfit' }}>{diabetesRiskPercent}%</span>
                            <span style={{ fontSize: '0.55rem', color: '#94a3b8', textTransform: 'uppercase' }}>Diabetes</span>
                          </div>
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'white', marginTop: '0.5rem', textAlign: 'center' }}>Diabetes Index</div>
                      </div>

                    </div>

                    {/* Calculated Outcome Panel */}
                    <div className="risk-outcome-panel" style={{ marginTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                        <span className="pulse-circle-container" style={{ backgroundColor: `${getRiskColor(Math.max(cardioRiskPercent, diabetesRiskPercent))}22` }}>
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: getRiskColor(Math.max(cardioRiskPercent, diabetesRiskPercent)) }} />
                        </span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'white' }}>
                          Assessment: {activeAdvice.label}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: '1.4' }}>
                        {activeAdvice.advice}
                      </p>

                      <button className="btn btn-primary btn-sm" onClick={handleCTAClick} style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>
                        Log Biometrics to Profile
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* CORE FEATURES GRID */}
      <section className="home-features-section" id="features">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>Platform Capacities</span>
          <h2 style={{ fontSize: '2.25rem', color: 'white', fontFamily: 'Outfit' }}>Autonomous Care & Clinical Intelligence</h2>
          <p style={{ maxWidth: '600px', margin: '0.5rem auto 0', color: '#94a3b8' }}>
            Built around security, clinical speed, and ease of use. MedAI offers distinct suites for patients and practitioners.
          </p>
        </div>

        <h3 className="section-divider-title">Patient Care Suite</h3>
        <div className="features-grid" style={{ marginBottom: '3rem' }}>
          {[
            {
              icon: Brain,
              title: "Symptom Analyzer",
              desc: "Deep neural network checking of physiological symptoms. Evaluates potential diagnoses and maps actionable clinical triage instructions.",
              color: "#3b82f6",
              path: "/symptom-checker"
            },
            {
              icon: Sparkles,
              title: "24/7 AI Medical Chatbot",
              desc: "Quick text and voice dialogue regarding medication guidelines, nutritional planning, and basic first aid instructions.",
              color: "#8b5cf6",
              path: "/chatbot"
            },
            {
              icon: Shield,
              title: "SOS Emergency Registry",
              desc: "Instant location-based emergency directory, listing local hospitals, emergency hotlines, and immediate first-aid protocols.",
              color: "#ef4444",
              path: "/emergency"
            }
          ].map((feat, idx) => (
            <div key={idx} className="feat-card" onClick={() => navigate(feat.path)}>
              <div className="feat-icon-box" style={{ background: `${feat.color}12`, border: `1px solid ${feat.color}25` }}>
                <feat.icon size={22} color={feat.color} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '0.5rem', fontFamily: 'Outfit' }}>{feat.title}</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', flex: 1 }}>{feat.desc}</p>
              <div className="feat-card-link" style={{ color: feat.color }}>
                Open Module <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>

        <h3 className="section-divider-title">Clinical Intelligence Portal</h3>
        <div className="features-grid">
          {[
            {
              icon: FileText,
              title: "Lab Report Parser",
              desc: "Upload blood reports, chemical panels, or lab logs and instantly retrieve translations into plain, conversational English.",
              color: "#ec4899",
              path: "/report-analyzer"
            },
            {
              icon: BarChart3,
              title: "Vitals Analytics Dashboard",
              desc: "Plot sugar indices, systolic blood pressure logs, and BMI charts over time. Complete with critical range alert frameworks.",
              color: "#10b981",
              path: "/analytics"
            },
            {
              icon: Activity,
              title: "Disease Risk Prediction",
              desc: "Enables users to calculate metabolic, neurological, and cardiovascular disease risk levels by feeding biological metrics.",
              color: "#06b6d4",
              path: "/disease-prediction"
            }
          ].map((feat, idx) => (
            <div key={idx} className="feat-card" onClick={() => navigate(feat.path)}>
              <div className="feat-icon-box" style={{ background: `${feat.color}12`, border: `1px solid ${feat.color}25` }}>
                <feat.icon size={22} color={feat.color} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '0.5rem', fontFamily: 'Outfit' }}>{feat.title}</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', flex: 1 }}>{feat.desc}</p>
              <div className="feat-card-link" style={{ color: feat.color }}>
                Access Portal <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="badge badge-accent" style={{ marginBottom: '0.5rem' }}>Medical Advisory Board</span>
          <h2 style={{ fontSize: '2.25rem', color: 'white', fontFamily: 'Outfit' }}>Trusted by Healthcare Professionals</h2>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card card-glass">
            <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.75rem' }}>
              {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="#f59e0b" stroke="none" />)}
            </div>
            <p className="testi-text">
              "The Vitlas Analytics and Lab Report Parser save significant time. Patients arrive with well-structured reports, which drastically improves consultation efficiency."
            </p>
            <div className="testi-author">
              <div className="author-details">
                <span className="author-name">Dr. Amanda Ross, MD</span>
                <span className="author-sub">Chief Clinical Officer, Apex Health</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card card-glass">
            <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.75rem' }}>
              {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="#f59e0b" stroke="none" />)}
            </div>
            <p className="testi-text">
              "MedAI’s triage accuracy is impressive. The tool behaves as a reliable patient-intake coordinator that successfully identifies critical symptoms requiring immediate clinical care."
            </p>
            <div className="testi-author">
              <div className="author-details">
                <span className="author-name">Dr. David Cho, FACC</span>
                <span className="author-sub">Consulting Cardiologist</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section" id="faq">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>Patient Resources</span>
          <h2 style={{ fontSize: '2.25rem', color: 'white', fontFamily: 'Outfit' }}>Frequently Asked Questions</h2>
        </div>

        <div className="faq-wrapper">
          {faqData.map((faq, idx) => (
            <div key={idx} className={`faq-item card-glass ${openFaq === idx ? 'open' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(idx)}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '0.95rem' }}>
                  <HelpCircle size={16} color="#3b82f6" />
                  {faq.q}
                </span>
                <ChevronDown size={18} className="faq-arrow" />
              </button>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="home-cta-section">
        <div className="cta-box card-glass">
          <div className="cta-glow" />
          <h2 style={{ fontSize: '2.5rem', fontFamily: 'Outfit', color: 'white', marginBottom: '1rem', lineHeight: 1.2 }}>
            Empower Your Healthcare Journey with Intelligence
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 1.5rem', color: '#94a3b8', fontSize: '1.05rem' }}>
            Register to join clinical coordinators and practitioners using MedAI to automate triaging, monitor biometric ranges, and run disease-risk indexes.
          </p>
          <button className="btn btn-primary btn-lg glow-primary" onClick={handleCTAClick} id="bottom-cta-btn">
            Create Free Patient Account <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Heart size={16} color="white" />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', fontFamily: 'Outfit' }}>MedAI</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5 }}>
              State-of-the-art AI medical diagnostic intelligence and secure health tracker.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.875rem', color: 'white', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Platform</h4>
            <div className="footer-links">
              <a href="#features">AI Features</a>
              <a href="#sandbox">Clinical Sandbox</a>
              <a href="/medicines" onClick={(e) => { e.preventDefault(); navigate('/medicines'); }}>Medicine Search</a>
              <a href="/analytics" onClick={(e) => { e.preventDefault(); navigate('/analytics'); }}>Vitals Analytics</a>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.875rem', color: 'white', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Panels</h4>
            <div className="footer-links">
              <a href="/doctor" onClick={(e) => { e.preventDefault(); navigate('/doctor'); }}>Doctor Portal</a>
              <a href="/admin" onClick={(e) => { e.preventDefault(); navigate('/admin'); }}>Admin Analytics</a>
              <a href="/profile" onClick={(e) => { e.preventDefault(); navigate('/profile'); }}>Patient Profile</a>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.875rem', color: 'white', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Compliance & Safety</h4>
            <p style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: '1.5' }}>
              HIPAA compliant data systems. All diagnostic suggestions represent algorithmic suggestions and should not replace formal practitioner evaluation.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.5rem', marginTop: '3rem', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8rem', color: '#64748b' }}>
          <span>© 2026 MedAI Inc. All rights reserved. Registered Clinical Sandbox.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ color: '#64748b' }}>Privacy Policy</a>
            <a href="#" style={{ color: '#64748b' }}>Terms of Service</a>
            <a href="#" style={{ color: '#64748b' }}>Disclaimer</a>
          </div>
        </div>
      </footer>

      {/* HOMEPAGE SPECIFIC CSS BLOCKS */}
      <style>{`
        .home-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 4rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          background: rgba(2, 6, 23, 0.8);
          backdrop-filter: blur(20px);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .home-nav-links {
          display: flex;
          gap: 2.5rem;
        }
        .home-nav-links a {
          color: #94a3b8;
          font-weight: 500;
          font-size: 0.925rem;
          transition: color 0.2s;
          text-decoration: none;
        }
        .home-nav-links a:hover {
          color: #3b82f6;
        }
        .home-hero {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 4rem;
          padding: 6.5rem 4rem;
          max-width: 1300px;
          margin: 0 auto;
          align-items: center;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(6, 182, 212, 0.08);
          border: 1px solid rgba(6, 182, 212, 0.25);
          color: #22d3ee;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 0.35rem 0.85rem;
          border-radius: 9999px;
          margin-bottom: 1.5rem;
          letter-spacing: 0.03em;
        }
        .hero-title {
          font-size: 3.5rem;
          line-height: 1.15;
          font-weight: 900;
          color: white;
          margin-bottom: 1.25rem;
          font-family: Outfit, sans-serif;
        }
        .gradient-text {
          background: linear-gradient(135deg, #3b82f6, #06b6d4 50%, #8b5cf6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
        }
        .hero-subtitle {
          font-size: 1.125rem;
          line-height: 1.6;
          color: #94a3b8;
          margin-bottom: 2rem;
          max-width: 580px;
        }
        .hero-status-beacon {
          margin-top: 2rem;
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.04);
        }
        .status-dot-pulse {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10b981;
          position: relative;
        }
        .status-dot-pulse::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: inherit;
          animation: status-ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
          left: 0;
          top: 0;
        }
        @keyframes status-ping {
          75%, 100% { transform: scale(3.5); opacity: 0; }
        }
        .hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .visual-container {
          position: relative;
          width: 100%;
          max-width: 480px;
        }
        .hero-image {
          width: 100%;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.8);
          position: relative;
          z-index: 10;
        }
        .image-overlay-glow {
          position: absolute;
          inset: -12px;
          border-radius: 26px;
          background: linear-gradient(135deg, #3b82f6, #06b6d4, #8b5cf6);
          filter: blur(20px);
          opacity: 0.2;
          z-index: 0;
        }
        .live-badge-card {
          position: absolute;
          z-index: 20;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 14px;
          box-shadow: 0 15px 35px rgba(0,0,0,0.6);
          border: 1px solid rgba(255,255,255,0.06);
        }
        .pulse-circle-container {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(16, 185, 129, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .badge-spark-wrap {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(6, 182, 212, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .heart-wave-svg path {
          stroke-dasharray: 60;
          stroke-dashoffset: 60;
          animation: waveDraw 2.5s linear infinite;
        }
        @keyframes waveDraw {
          to { stroke-dashoffset: -60; }
        }

        .animate-float-card {
          animation: floatEffect 6s ease-in-out infinite;
        }
        .animate-float-card-delay {
          animation: floatEffect 6s ease-in-out infinite alternate;
          animation-delay: 1.5s;
        }
        @keyframes floatEffect {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        /* Metrics Row */
        .home-metrics {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          padding: 3.5rem 4rem;
          max-width: 1300px;
          margin: 0 auto;
          border-top: 1px solid rgba(255,255,255,0.04);
        }
        .metric-box {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .metric-icon-wrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .metric-title {
          font-family: Outfit, sans-serif;
          font-size: 1.65rem;
          font-weight: 800;
          line-height: 1.1;
        }
        .metric-desc {
          font-size: 0.8rem;
          color: #64748b;
          font-weight: 500;
          margin-top: 0.15rem;
        }

        /* Trust Ribbon */
        .trust-ribbon {
          padding: 1.5rem 4rem;
          background: rgba(13, 20, 36, 0.45);
          border-top: 1px solid rgba(255,255,255,0.03);
          border-bottom: 1px solid rgba(255,255,255,0.03);
        }
        .trust-container {
          max-width: 1300px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
        .trust-title {
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          color: #64748b;
        }
        .trust-grid {
          display: flex;
          gap: 2.5rem;
          flex-wrap: wrap;
        }
        .trust-badge-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #94a3b8;
          font-size: 0.825rem;
          font-weight: 600;
        }

        /* Sandbox Section */
        .home-demo-section {
          padding: 6.5rem 4rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .sandbox-wrapper {
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.06);
          overflow: hidden;
          background: rgba(15, 23, 42, 0.4);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
        }
        .sandbox-tabs {
          display: flex;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          background: rgba(2, 6, 23, 0.5);
        }
        .sandbox-tab-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          padding: 1.25rem;
          border: none;
          background: transparent;
          color: #64748b;
          font-size: 0.95rem;
          font-weight: 700;
          font-family: var(--font-display);
          cursor: pointer;
          transition: all 0.25s ease;
          border-bottom: 2px solid transparent;
        }
        .sandbox-tab-btn:hover {
          color: white;
          background: rgba(255,255,255,0.02);
        }
        .sandbox-tab-btn.active {
          color: #3b82f6;
          border-bottom-color: #3b82f6;
          background: rgba(59, 130, 246, 0.04);
        }
        .sandbox-content-area {
          padding: 2.5rem;
        }

        /* Symptom Selector */
        .symptom-select-buttons {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .symptom-item-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.04);
          background: rgba(2, 6, 23, 0.35);
          color: #cbd5e1;
          font-size: 0.875rem;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .symptom-item-btn:hover {
          background: rgba(255,255,255,0.03);
          border-color: rgba(255,255,255,0.1);
          color: white;
          transform: translateX(4px);
        }
        .symptom-item-btn.active {
          background: rgba(59,130,246,0.1);
          border-color: rgba(59,130,246,0.3);
          color: white;
        }

        /* Chat terminal */
        .chat-terminal-box {
          background: #030712;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 1.5rem;
          min-height: 310px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          position: relative;
        }
        .terminal-placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          text-align: center;
        }
        .chat-bubbles-container {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          width: 100%;
        }
        .chat-bubble {
          max-width: 85%;
          padding: 0.75rem 1rem;
          border-radius: 14px;
          font-size: 0.85rem;
          line-height: 1.45;
        }
        .chat-bubble.ai {
          align-self: flex-start;
          background: rgba(30, 41, 59, 0.6);
          color: #e2e8f0;
          border: 1px solid rgba(255,255,255,0.04);
          border-bottom-left-radius: 2px;
        }
        .bubble-sender {
          font-size: 0.65rem;
          font-weight: 800;
          text-transform: uppercase;
          color: #3b82f6;
          margin-bottom: 0.2rem;
        }
        .chat-bubble.user {
          align-self: flex-end;
          background: #3b82f6;
          color: white;
          border-bottom-right-radius: 2px;
        }
        .chat-options-group {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          justify-content: flex-end;
        }
        .chat-opt-btn {
          padding: 0.5rem 0.85rem;
          border-radius: 20px;
          border: 1px solid rgba(59, 130, 246, 0.4);
          background: rgba(59, 130, 246, 0.08);
          color: #60a5fa;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .chat-opt-btn:hover {
          background: #3b82f6;
          color: white;
        }
        .chat-opt-btn.danger-hover:hover {
          background: #ef4444;
          border-color: #ef4444;
        }
        .chat-loading-spinner-box {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(6, 182, 212, 0.04);
          border-radius: 12px;
        }
        .simulating-spinner {
          width: 24px;
          height: 24px;
          border: 3px solid rgba(6, 182, 212, 0.2);
          border-top-color: #06b6d4;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        /* Triage output card */
        .triage-result-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          padding: 1.25rem;
          margin-top: 0.5rem;
        }
        .triage-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 0.75rem;
        }
        .triage-badge {
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 0.25rem 0.65rem;
          border-radius: 6px;
        }
        .info-sub-label {
          font-size: 0.68rem;
          text-transform: uppercase;
          color: #64748b;
          font-weight: 800;
          margin-bottom: 0.2rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .triage-advice-box {
          background: rgba(255,255,255,0.01);
          padding: 0.75rem 1rem;
          border-radius: 8px;
        }
        .emergency-flash-box {
          padding: 0.65rem 0.85rem;
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.18);
          border-radius: 8px;
          display: flex;
          gap: 0.5rem;
          align-items: center;
          margin-top: 1rem;
        }

        /* Risk Sliders UI */
        .slider-group {
          display: flex;
          flex-direction: column;
        }
        .slider-label-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: #94a3b8;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }
        .slider-bar {
          -webkit-appearance: none;
          width: 100%;
          height: 6px;
          border-radius: 3px;
          background: rgba(255,255,255,0.08);
          outline: none;
        }
        .slider-bar::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(59,130,246,0.5);
          transition: background 0.15s;
        }
        .slider-bar::-webkit-slider-thumb:hover {
          background: #60a5fa;
        }
        .slider-limits {
          display: flex;
          justify-content: space-between;
          font-size: 0.68rem;
          color: #64748b;
          margin-top: 0.35rem;
        }

        /* Gauges */
        .gauges-flex-row {
          display: flex;
          gap: 2rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .risk-gauge-box {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .circular-gauge-container {
          position: relative;
          width: 100px;
          height: 100px;
        }
        .circular-gauge-svg {
          transform: rotate(-90deg);
        }
        .gauge-bg-circle {
          fill: none;
          stroke: rgba(255,255,255,0.04);
          stroke-width: 6;
        }
        .gauge-progress-circle {
          fill: none;
          stroke-width: 6;
          stroke-linecap: round;
          transition: stroke-dashoffset 0.4s ease, stroke 0.3s;
        }
        .gauge-overlay-text {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          line-height: 1.1;
        }

        /* Features */
        .home-features-section {
          padding: 6.5rem 4rem;
          max-width: 1300px;
          margin: 0 auto;
        }
        .section-divider-title {
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #64748b;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          padding-bottom: 0.5rem;
          font-family: var(--font-display);
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .feat-card {
          background: rgba(17, 24, 39, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 18px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }
        .feat-card:hover {
          transform: translateY(-5px);
          border-color: rgba(59, 130, 246, 0.3);
          background: rgba(17, 24, 39, 0.75);
          box-shadow: 0 20px 40px rgba(0,0,0,0.6);
        }
        .feat-icon-box {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }
        .feat-card-link {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
          font-weight: 700;
          margin-top: 1.5rem;
          transition: transform 0.2s;
        }
        .feat-card:hover .feat-card-link {
          transform: translateX(4px);
        }

        /* Testimonials */
        .testimonials-section {
          padding: 5rem 4rem;
          max-width: 1100px;
          margin: 0 auto;
        }
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }
        .testimonial-card {
          padding: 2rem;
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,0.05);
          background: rgba(17, 24, 39, 0.3);
        }
        .testi-text {
          font-size: 0.95rem;
          line-height: 1.6;
          color: #cbd5e1;
          margin-bottom: 1.5rem;
          font-style: italic;
        }
        .testi-author {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .author-details {
          display: flex;
          flex-direction: column;
        }
        .author-name {
          font-size: 0.875rem;
          font-weight: 700;
          color: white;
        }
        .author-sub {
          font-size: 0.75rem;
          color: #64748b;
        }

        /* FAQ Section */
        .faq-section {
          padding: 6.5rem 4rem;
          max-width: 900px;
          margin: 0 auto;
        }
        .faq-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .faq-item {
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,0.05);
          overflow: hidden;
          background: rgba(17, 24, 39, 0.2);
          transition: border-color 0.2s;
        }
        .faq-item:hover {
          border-color: rgba(255,255,255,0.1);
        }
        .faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          border: none;
          background: transparent;
          color: white;
          text-align: left;
          cursor: pointer;
        }
        .faq-arrow {
          color: #64748b;
          transition: transform 0.25s ease;
        }
        .faq-item.open .faq-arrow {
          transform: rotate(180deg);
          color: #3b82f6;
        }
        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s cubic-bezier(0, 1, 0, 1);
          padding: 0 1.5rem;
        }
        .faq-item.open .faq-answer {
          max-height: 200px;
          padding: 0 1.5rem 1.25rem;
          transition: max-height 0.3s cubic-bezier(1, 0, 1, 0);
        }
        .faq-answer p {
          font-size: 0.85rem;
          color: #94a3b8;
          line-height: 1.5;
        }

        /* Call To Action */
        .home-cta-section {
          padding: 6rem 4rem;
          max-width: 1300px;
          margin: 0 auto;
        }
        .cta-box {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(30, 41, 59, 0.8) 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          padding: 4.5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.8);
        }
        .cta-glow {
          position: absolute;
          bottom: -50px;
          left: 50%;
          transform: translateX(-50%);
          width: 400px;
          height: 200px;
          background: rgba(59,130,246,0.15);
          filter: blur(80px);
          pointer-events: none;
        }

        /* Footer */
        .home-footer {
          background: #01040f;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 5rem 4rem 2.5rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 0.8fr 1.2fr;
          gap: 4rem;
          max-width: 1300px;
          margin: 0 auto;
        }
        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .footer-links a {
          color: #64748b;
          font-size: 0.85rem;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-links a:hover {
          color: white;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Responsive Design */
        @media (max-width: 1100px) {
          .home-hero { grid-template-columns: 1fr; gap: 3rem; text-align: center; padding: 4rem 2rem; }
          .hero-subtitle { margin-left: auto; margin-right: auto; }
          .hero-content { display: flex; flex-direction: column; align-items: center; }
          .home-metrics { grid-template-columns: repeat(2, 1fr); padding: 3rem 2rem; }
          .features-grid { grid-template-columns: repeat(2, 1fr); }
          .footer-grid { grid-template-columns: repeat(2, 1fr); gap: 3rem; }
          .home-header { padding: 1.25rem 2rem; }
          .home-nav-links { display: none; }
          .testimonials-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .home-metrics { grid-template-columns: 1fr; gap: 2rem; }
          .features-grid { grid-template-columns: 1fr; }
          .footer-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .hero-title { font-size: 2.5rem; }
          .cta-box { padding: 3rem 1.5rem; }
          .home-demo-section { padding: 4rem 1.5rem; }
          .grid-mobile-1 { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
          .sandbox-content-area { padding: 1.5rem; }
          .trust-ribbon { padding: 1.5rem 2rem; }
          .trust-grid { gap: 1.25rem; }
        }
      `}</style>
    </div>
  );
}
