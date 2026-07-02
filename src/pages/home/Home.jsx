import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Heart, Shield, Brain, FileText, Pill, BarChart3, Mic,
  Activity, ArrowRight, Sparkles, CheckCircle2, Clock, Users,
  Star, ChevronRight, AlertCircle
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

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedSymptom, setSelectedSymptom] = useState(null);
  const [simulating, setSimulating] = useState(false);
  const [demoResult, setDemoResult] = useState(null);

  const handleDemoSymptom = (key) => {
    setSelectedSymptom(key);
    setSimulating(true);
    setDemoResult(null);

    // Simulate diagnostic latency
    setTimeout(() => {
      setSimulating(false);
      setDemoResult(mockSymptomScenarios[key]);
    }, 1000);
  };

  const handleCTAClick = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="home-container" style={{ background: '#020617', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* Glow overlays */}
      <div style={{ position: 'absolute', top: '-10%', left: '5%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.15)', filter: 'blur(100px)', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '25%', right: '5%', width: '450px', height: '450px', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.1)', filter: 'blur(120px)', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '15%', left: '10%', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.08)', filter: 'blur(130px)', zIndex: 0, pointerEvents: 'none' }} />

      {/* HEADER NAVBAR */}
      <header className="home-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', display: 'flex', alignItems: 'center', justify: 'center', boxShadow: '0 0 20px rgba(59,130,246,0.3)' }}>
            <Heart size={22} color="white" />
          </div>
          <div>
            <span style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: 'Outfit', background: 'linear-gradient(135deg, #ffffff, #e2e8f0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '0.5px' }}>MedAI</span>
          </div>
        </div>

        <nav className="home-nav-links">
          <a href="#features">Features</a>
          <a href="#demo">Interactive Demo</a>
          <a href="#stats">Platform Impact</a>
          <a href="#technology">AI Models</a>
        </nav>

        <div>
          {user ? (
            <button className="btn btn-primary" onClick={() => navigate('/dashboard')} id="nav-dashboard-btn">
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
             <span>Next-Gen Autonomous AI Medical Assistant</span>
          </div>
          <h1 className="hero-title">
            AI-Powered Healthcare.<br />
            <span className="gradient-text">Smarter. Faster. Personalized.</span>
          </h1>
          <p className="hero-subtitle">
            Instantly check symptoms, compute cardiovascular & diabetes risk indexes, translate medical scans, and receive 24/7 guidance—all integrated into a single clinical portal.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <button className="btn btn-primary btn-lg glow-primary" onClick={handleCTAClick} id="hero-primary-cta">
              {user ? 'Open Dashboard' : 'Explore Platform Now'} <ArrowRight size={20} />
            </button>
            <a href="#demo" className="btn btn-secondary btn-lg" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              Try Live Demo
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-container">
            <img src="/assets/medical_ai_hero.png" alt="Medical AI Visual" className="hero-image" />
            <div className="image-overlay-glow" />
            {/* Embedded Live Badges */}
            <div className="live-badge-card card-glass" style={{ top: '10%', left: '-5%', animation: 'float 5s ease-in-out infinite' }}>
              <Activity size={18} color="#10b981" />
              <div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Live Vitals Sync</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white' }}>98 bpm • Normal</div>
              </div>
            </div>
            <div className="live-badge-card card-glass" style={{ bottom: '15%', right: '-5%', animation: 'float 6s ease-in-out infinite alternate' }}>
              <Brain size={18} color="#8b5cf6" />
              <div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>AI Diagnostic accuracy</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white' }}>91.4% (Class-A)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS ROW */}
      <section className="home-metrics" id="stats">
        {[
          { icon: Brain, title: "500,000+", desc: "AI Health Analyses", color: "#3b82f6" },
          { icon: Shield, title: "91.4% Score", desc: "Diagnostic Accuracy", color: "#10b981" },
          { icon: Clock, title: "2.3 Minutes", desc: "Average Consultation", color: "#f59e0b" },
          { icon: Users, title: "99.98%", desc: "Platform Uptime", color: "#8b5cf6" },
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

      {/* SYMPTOM CHECKER DEMO WIDGET */}
      <section className="home-demo-section" id="demo">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="badge badge-accent" style={{ marginBottom: '0.5rem' }}>Interactive Sandbox</span>
          <h2 style={{ fontSize: '2.25rem', color: 'white' }}>Try the MedAI Quick-Check Engine</h2>
          <p style={{ maxWidth: '600px', margin: '0.5rem auto 0', color: '#94a3b8' }}>
            Experience our clinical natural language intelligence. Select one of the common complaints below to see a real-time diagnostic triage simulation.
          </p>
        </div>

        <div className="demo-widget-wrapper card-glass">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'white', marginBottom: '0.25rem' }}>Select a symptom to analyze:</h3>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {[
                { label: "🤕 Severe Headache", key: "headache" },
                { label: "💨 Dry Cough", key: "cough" },
                { label: "💤 Chronic Fatigue", key: "fatigue" },
                { label: "⚡ Sharp Chest Pain", key: "chestpain" },
                { label: "🦴 Morning Joint Stiffness", key: "jointpain" }
              ].map(item => (
                <button
                  key={item.key}
                  onClick={() => handleDemoSymptom(item.key)}
                  className={`btn ${selectedSymptom === item.key ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ borderRadius: 20 }}
                  id={`demo-btn-${item.key}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="demo-screen-box">
              {simulating ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '180px', gap: '1rem' }}>
                  <div className="simulating-spinner" />
                  <span style={{ fontSize: '0.9rem', color: '#06b6d4', fontWeight: 600, letterSpacing: '0.5px' }}>MEDAI DIAGNOSTIC ENGINE ANALYZING REPORT...</span>
                </div>
              ) : demoResult ? (
                <div className="demo-result-card animate-fadeIn">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#94a3b8', fontWeight: 700 }}>Stated Symptoms</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white', fontFamily: 'Outfit' }}>{selectedSymptom ? mockSymptomScenarios[selectedSymptom].symptom : ''}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <span className="badge" style={{ backgroundColor: `${demoResult.color}15`, color: demoResult.color, border: `1px solid ${demoResult.color}30` }}>
                        Severity: {demoResult.severity}
                      </span>
                      <span className="badge badge-primary">
                        Confidence: {demoResult.accuracy}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.25rem' }} className="grid-mobile-1">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <Brain size={16} color="#06b6d4" />
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#f1f5f9' }}>Likely Differential</span>
                      </div>
                      <div style={{ fontSize: '0.95rem', color: 'white', fontWeight: 600 }}>{demoResult.condition}</div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.25rem' }}>Contributors: {demoResult.factors}</div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <Shield size={16} color="#10b981" />
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#f1f5f9' }}>Recommended Triage Action</span>
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: '1.5' }}>{demoResult.triage}</div>
                    </div>
                  </div>

                  {demoResult.severity === 'Critical' && (
                    <div style={{ padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
                      <AlertCircle size={20} color="#ef4444" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '0.8rem', color: '#fca5a5' }}>
                        <strong>Critical Notice:</strong> Emergency conditions detected. Navigate to our <a href="/emergency" onClick={(e) => { e.preventDefault(); navigate('/emergency'); }} style={{ color: '#f87171', textDecoration: 'underline', fontWeight: 700 }}>Emergency SOS Center</a> for location details.
                      </span>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button className="btn btn-primary" onClick={handleCTAClick} id="demo-consult-btn">
                      Begin Detailed Medical Intake <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '180px', color: '#64748b', textCenter: true }}>
                  <Activity size={32} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
                  <div style={{ fontSize: '0.9rem' }}>Select a symptom button above to process diagnostic simulation.</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES GRID */}
      <section className="home-features-section" id="features">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>Platform Capacities</span>
          <h2 style={{ fontSize: '2.25rem', color: 'white' }}>State-of-the-Art Clinical Modules</h2>
          <p style={{ maxWidth: '600px', margin: '0.5rem auto 0', color: '#94a3b8' }}>
            Built around security, accuracy, and ease of use. MedAI offers five primary modules for complete health oversight.
          </p>
        </div>

        <div className="features-grid">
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
              icon: Activity,
              title: "Disease Risk Intelligence",
              desc: "Enables users to calculate metabolic, neurological, and cardiovascular disease risk levels by feeding biological metrics.",
              color: "#06b6d4",
              path: "/disease-prediction"
            },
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
              icon: Shield,
              title: "SOS Center",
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
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="home-cta-section">
        <div className="cta-box card-glass">
          <div className="cta-glow" />
          <h2 style={{ fontSize: '2.5rem', fontFamily: 'Outfit', color: 'white', marginBottom: '1rem', lineHeight: 1.2 }}>
            Empower Your Health Journey with Artificial Intelligence
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 1.5rem', color: '#94a3b8', fontSize: '1.05rem' }}>
            Join thousands of patients and practitioners already using MedAI to automate clinical triaging, record vitals, and predict chronic disease indices.
          </p>
          <button className="btn btn-primary btn-lg glow-primary" onClick={handleCTAClick} id="bottom-cta-btn">
            Create Free Account Now <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', display: 'flex', alignItems: 'center', justify: 'center' }}>
                <Heart size={16} color="white" />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', fontFamily: 'Outfit' }}>MedAI</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>
              State-of-the-art AI medical diagnostic intelligence and secure health tracker.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.875rem', color: 'white', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Platform</h4>
            <div className="footer-links">
              <a href="#features">AI Features</a>
              <a href="#demo">Symptom Checker</a>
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
          grid-template-columns: 1.1fr 0.9fr;
          gap: 4rem;
          padding: 6rem 4rem;
          max-width: 1300px;
          margin: 0 auto;
          align-items: center;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(6, 182, 212, 0.08);
          border: 1px solid rgba(6, 182, 212, 0.2);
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
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
          position: relative;
          z-index: 10;
          animation: floatHero 6s ease-in-out infinite;
        }
        .image-overlay-glow {
          position: absolute;
          inset: -10px;
          border-radius: 22px;
          background: linear-gradient(135deg, #3b82f6, #06b6d4, #8b5cf6);
          filter: blur(15px);
          opacity: 0.25;
          z-index: 0;
          animation: floatHero 6s ease-in-out infinite;
        }
        .live-badge-card {
          position: absolute;
          z-index: 20;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 14px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
        .home-metrics {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          padding: 3rem 4rem;
          max-width: 1300px;
          margin: 0 auto;
          border-top: 1px solid rgba(255,255,255,0.04);
          border-bottom: 1px solid rgba(255,255,255,0.04);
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
          font-size: 1.6rem;
          font-weight: 800;
          line-height: 1.1;
        }
        .metric-desc {
          font-size: 0.8rem;
          color: #64748b;
          font-weight: 500;
          margin-top: 0.15rem;
        }
        .home-demo-section {
          padding: 6rem 4rem;
          max-width: 1100px;
          margin: 0 auto;
        }
        .demo-widget-wrapper {
          padding: 2.25rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(15, 23, 42, 0.45);
        }
        .demo-screen-box {
          margin-top: 1.5rem;
          background: #030712;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 14px;
          padding: 1.5rem;
          min-height: 180px;
          position: relative;
        }
        .simulating-spinner {
          width: 32px;
          height: 32px;
          border: 3.5px solid rgba(6, 182, 212, 0.2);
          border-top-color: #06b6d4;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        .demo-result-card {
          height: 100%;
        }
        .home-features-section {
          padding: 6rem 4rem;
          max-width: 1300px;
          margin: 0 auto;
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
          background: rgba(17, 24, 39, 0.7);
          box-shadow: 0 15px 30px rgba(0,0,0,0.6);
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
        .home-cta-section {
          padding: 6rem 4rem;
          max-width: 1300px;
          margin: 0 auto;
        }
        .cta-box {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9) 0%, rgba(30, 41, 59, 0.8) 100%);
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

        /* Animations */
        @keyframes floatHero {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-8px) scale(1.02); }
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
          .home-nav-links { display: none; } /* Hide navigation links on mobile/tablet */
        }
        @media (max-width: 768px) {
          .home-metrics { grid-template-columns: 1fr; gap: 2rem; }
          .features-grid { grid-template-columns: 1fr; }
          .footer-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .hero-title { font-size: 2.5rem; }
          .cta-box { padding: 3rem 1.5rem; }
          .home-demo-section { padding: 4rem 1.5rem; }
          .grid-mobile-1 { grid-template-columns: 1fr !important; gap: 1rem !important; }
        }
      `}</style>
    </div>
  );
}
