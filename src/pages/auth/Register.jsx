import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Heart, User, Mail, Lock, Phone, Check, ArrowRight, ArrowLeft, Shield, Stethoscope, AlertCircle } from 'lucide-react';

const STEPS = ['Role Selection', 'Personal Info', 'Health Details', 'Account Setup'];

export default function Register() {
  const navigate = useNavigate();
  const { register, loginWithGoogle, authError, setAuthError, isLocalMode } = useAuth();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [form, setForm] = useState({
    role: 'patient',
    firstName: '', lastName: '', email: '', phone: '', dob: '', gender: '',
    bloodGroup: '', height: '', weight: '', conditions: [], allergies: '',
    password: '', confirmPassword: '',
  });
  const [validationError, setValidationError] = useState('');

  const conditions = ['Diabetes', 'Hypertension', 'Heart Disease', 'Asthma', 'Kidney Disease', 'Liver Disease', 'Thyroid', 'Cancer'];

  // ✅ REAL Google Sign Up
  const handleGoogleSignup = async () => {
    setGoogleLoading(true);
    setAuthError(null);
    const res = await loginWithGoogle();
    setGoogleLoading(false);
    if (res && res.success) {
      navigate('/dashboard');
    }
  };

  const toggleCondition = (c) => {
    setForm(f => ({
      ...f,
      conditions: f.conditions.includes(c) ? f.conditions.filter(x => x !== c) : [...f.conditions, c]
    }));
  };

  const validateStep = () => {
    if (step === 1) {
      if (!form.firstName.trim()) return 'First name zaroori hai';
      if (!form.lastName.trim()) return 'Last name zaroori hai';
      if (!form.email.trim() || !form.email.includes('@')) return 'Valid email daalo';
    }
    if (step === 3) {
      if (!form.password || form.password.length < 6) return 'Password kam se kam 6 characters ka hona chahiye';
      if (form.password !== form.confirmPassword) return 'Dono passwords match nahi kar rahe';
    }
    return '';
  };

  const handleNext = () => {
    const err = validateStep();
    if (err) { setValidationError(err); return; }
    setValidationError('');
    if (step === 1 && form.role !== 'patient') {
      setStep(3);
    } else {
      setStep(s => s + 1);
    }
  };

  const handleBack = () => {
    setValidationError('');
    setAuthError(null);
    if (step === 3 && form.role !== 'patient') {
      setStep(1);
    } else {
      setStep(s => s - 1);
    }
  };

  // ✅ REAL Firebase Register
  const handleSubmit = async () => {
    const err = validateStep();
    if (err) { setValidationError(err); return; }
    setValidationError('');
    setLoading(true);
    
    const res = await register(form.email, form.password, {
      firstName: form.firstName,
      lastName: form.lastName,
      phone: form.phone,
      dob: form.dob,
      gender: form.gender,
      role: form.role,
      bloodGroup: form.bloodGroup,
      height: form.height,
      weight: form.weight,
      conditions: form.conditions,
      allergies: form.allergies,
    });
    
    setLoading(false);
    if (res && res.success) {
      navigate('/dashboard');
    }
  };

  const roles = [
    { id: 'patient', label: 'Patient', icon: User, desc: 'Access AI healthcare & tracking', color: '#0ea5e9' },
    { id: 'doctor', label: 'Doctor', icon: Stethoscope, desc: 'Manage patients & appointments', color: '#8b5cf6' },
    { id: 'admin', label: 'Admin', icon: Shield, desc: 'System & analytics management', color: '#f59e0b' }
  ];

  const currentError = validationError || authError;

  return (
    <div className="auth-page" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
      
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 1) 0%, rgba(2, 6, 23, 1) 100%)'
      }}>
         <img src="/assets/medical_hero_bg.png" alt="Medical Background" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3, mixBlendMode: 'overlay', animation: 'pulse 10s infinite alternate' }} />
      </div>

      <div style={{ width: '100%', maxWidth: 650, position: 'relative', zIndex: 1, padding: '2rem' }}>
        
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 30px rgba(59,130,246,0.5)',
            animation: 'float 6s ease-in-out infinite'
          }}>
            <Heart size={28} color="white" />
          </div>
          <span style={{ fontSize: '2.5rem', fontWeight: 900, fontFamily: 'Outfit', background: 'linear-gradient(135deg, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>MedAI</span>
        </div>

        <div className="auth-card animate-scaleIn" style={{ padding: '3rem', background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(20px)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: '#ffffff' }}>Create your account</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>Step {step + 1} of {STEPS.length}: {STEPS[step]}</p>
          </div>

          {/* Local Mode Warning Banner */}
          {isLocalMode && (
            <div style={{
              display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '1rem',
              background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: '12px', marginBottom: '1.5rem', fontSize: '0.85rem', color: '#fbbf24',
              lineHeight: 1.4
            }}>
              <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.1rem' }}>⚠️</span> Local Offline Mode Active
              </div>
              <div style={{ opacity: 0.9 }}>
                Firebase credentials are not configured in <code style={{ color: '#ffffff', background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: 4 }}>src/firebase.js</code>. 
                Accounts are stored locally in the browser's localStorage. Real Google signup is simulated.
              </div>
            </div>
          )}

          {/* Step Indicator */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2.5rem' }}>
            {STEPS.map((s, i) => (
              <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? 'linear-gradient(90deg,#3b82f6,#06b6d4)' : 'rgba(255,255,255,0.1)', transition: 'all 0.4s ease' }} />
            ))}
          </div>

          {/* Error message */}
          {currentError && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '12px', marginBottom: '1.5rem', color: '#fca5a5', fontSize: '0.9rem' }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              {currentError}
            </div>
          )}

          <div style={{ minHeight: '320px' }}>
            {/* Step 0 – Role Selection */}
            {step === 0 && (
              <div className="animate-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label className="form-label" style={{ color: '#cbd5e1', marginBottom: '0.5rem', display: 'block' }}>Select your account type</label>
                {roles.map(r => (
                  <div 
                    key={r.id} 
                    onClick={() => setForm({ ...form, role: r.id })}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.25rem', borderRadius: '16px',
                      background: form.role === r.id ? 'rgba(59,130,246,0.1)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${form.role === r.id ? '#3b82f6' : 'rgba(255,255,255,0.05)'}`,
                      cursor: 'pointer', transition: 'all 0.3s ease'
                    }}
                    className="hover-scale"
                  >
                    <div style={{ width: 48, height: 48, borderRadius: '12px', background: `${r.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <r.icon size={24} color={r.color} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#f8fafc' }}>{r.label}</div>
                      <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{r.desc}</div>
                    </div>
                    {form.role === r.id && <Check size={24} color="#3b82f6" />}
                  </div>
                ))}

                <div style={{ display: 'flex', alignItems: 'center', margin: '1rem 0', color: '#64748b' }}>
                   <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                   <span style={{ padding: '0 1rem', fontSize: '0.85rem' }}>OR REGISTER WITH</span>
                   <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                </div>

                {/* ✅ REAL Google Sign Up */}
                <button 
                  type="button" 
                  className="w-full" 
                  onClick={handleGoogleSignup}
                  disabled={googleLoading}
                  style={{ height: '3.5rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontSize: '1rem', fontWeight: 500, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', transition: 'all 0.3s ease' }}
                >
                  {googleLoading ? (
                    <>
                      <span className="animate-spin" style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block' }} />
                      Opening Google...
                    </>
                  ) : (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      Sign up with Google
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Step 1 – Personal Info */}
            {step === 1 && (
              <div className="animate-fadeIn">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label className="form-label" style={{ color: '#cbd5e1' }}>First Name *</label>
                    <input className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} placeholder="Rahul" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
                  </div>
                  <div>
                    <label className="form-label" style={{ color: '#cbd5e1' }}>Last Name *</label>
                    <input className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} placeholder="Sharma" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
                  </div>
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label" style={{ color: '#cbd5e1' }}>Email Address *</label>
                  <input type="email" className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label className="form-label" style={{ color: '#cbd5e1' }}>Phone Number</label>
                    <input type="tel" className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                  </div>
                  <div>
                    <label className="form-label" style={{ color: '#cbd5e1' }}>Date of Birth</label>
                    <input type="date" className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} value={form.dob} onChange={e => setForm({...form, dob: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="form-label" style={{ color: '#cbd5e1' }}>Gender</label>
                  <select className="form-select" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}>
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 2 – Health Info */}
            {step === 2 && form.role === 'patient' && (
              <div className="animate-fadeIn">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label className="form-label" style={{ color: '#cbd5e1' }}>Blood Group</label>
                    <select className="form-select" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} value={form.bloodGroup} onChange={e => setForm({...form, bloodGroup: e.target.value})}>
                      <option value="">Select</option>
                      {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(b => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="form-label" style={{ color: '#cbd5e1' }}>Height (cm)</label>
                    <input type="number" className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} placeholder="170" value={form.height} onChange={e => setForm({...form, height: e.target.value})} />
                  </div>
                  <div>
                    <label className="form-label" style={{ color: '#cbd5e1' }}>Weight (kg)</label>
                    <input type="number" className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} placeholder="70" value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label" style={{ color: '#cbd5e1' }}>Existing Conditions</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                    {conditions.map(c => (
                      <button
                        key={c} type="button"
                        onClick={() => toggleCondition(c)}
                        style={{
                          padding: '0.5rem 1rem', borderRadius: 20, fontSize: '0.85rem', fontWeight: 500,
                          cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid',
                          borderColor: form.conditions.includes(c) ? '#3b82f6' : 'rgba(255,255,255,0.1)',
                          background: form.conditions.includes(c) ? 'rgba(59,130,246,0.2)' : 'rgba(2, 6, 23, 0.5)',
                          color: form.conditions.includes(c) ? '#60a5fa' : '#94a3b8',
                        }}
                      >
                        {form.conditions.includes(c) && <Check size={14} style={{ display: 'inline', marginRight: 4 }} />}
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="form-label" style={{ color: '#cbd5e1' }}>Allergies</label>
                  <input type="text" className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} placeholder="Koi allergy hai toh yahan likhein..." value={form.allergies} onChange={e => setForm({...form, allergies: e.target.value})} />
                </div>
              </div>
            )}

            {/* Step 3 – Password Setup */}
            {step === 3 && (
              <div className="animate-fadeIn">
                {/* Review Card */}
                <div style={{ padding: '1rem 1.25rem', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: '12px', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.8rem', color: '#60a5fa', fontWeight: 600, marginBottom: '0.5rem' }}>Account Summary</div>
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                    <div>👤 <strong style={{ color: '#e2e8f0' }}>{form.firstName} {form.lastName}</strong></div>
                    <div>📧 {form.email}</div>
                    {form.phone && <div>📱 {form.phone}</div>}
                    <div>🏷️ Role: <strong style={{ color: '#60a5fa', textTransform: 'capitalize' }}>{form.role}</strong></div>
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label" style={{ color: '#cbd5e1' }}>Password *</label>
                  <input type="password" className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} placeholder="Kam se kam 6 characters" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
                </div>
                <div style={{ marginBottom: '2rem' }}>
                  <label className="form-label" style={{ color: '#cbd5e1' }}>Confirm Password *</label>
                  <input type="password" className="form-input" style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} placeholder="Password dobara daalo" value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} />
                </div>

                <div style={{ padding: '1.25rem', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 16 }}>
                  <div style={{ fontSize: '0.9rem', color: '#34d399', fontWeight: 600, marginBottom: '0.5rem' }}>✓ Secure & Real Authentication</div>
                  <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0, lineHeight: 1.5 }}>
                    Aapka account Firebase se secure hoga. Real email/password se login karein. Sab data encrypted hai.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem' }}>
            {step > 0 && (
              <button onClick={handleBack} style={{ flex: 1, padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <ArrowLeft size={18} /> Back
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button onClick={handleNext} style={{ flex: 1, padding: '1rem', borderRadius: '12px', background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', border: 'none', color: 'white', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                Continue <ArrowRight size={18} />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={loading} style={{ flex: 1, padding: '1rem', borderRadius: '12px', background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none', color: 'white', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>
                {loading ? (
                  <>
                    <span className="animate-spin" style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block' }} />
                    Creating Account...
                  </>
                ) : (
                  <><Check size={18} /> Create Account</>
                )}
              </button>
            )}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.95rem', color: '#94a3b8' }}>
            Already have an account?{' '}
            <a href="/login" style={{ color: '#3b82f6', fontWeight: 600, textDecoration: 'none' }}>Sign in</a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes pulse { 0% { transform: scale(1); } 100% { transform: scale(1.05); } }
        .hover-scale:hover { transform: scale(1.02); }
      `}</style>
    </div>
  );
}
