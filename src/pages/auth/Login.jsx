import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, Heart, Mail, Lock, ArrowRight, Stethoscope, Brain, AlertCircle } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { login, loginWithGoogle, authError, setAuthError, isLocalMode } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAuthError(null);
    const res = await login(form.email, form.password);
    setLoading(false);
    if (res && res.success) {
      navigate('/dashboard');
    }
  };

  // ✅ REAL Google Login - actual Google account popup aayega
  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setAuthError(null);
    const res = await loginWithGoogle();
    setGoogleLoading(false);
    if (res && res.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-page" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 1) 0%, rgba(2, 6, 23, 1) 100%)'
      }}>
         <img src="/assets/medical_hero_bg.png" alt="Medical Background" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4, mixBlendMode: 'overlay', animation: 'pulse 10s infinite alternate' }} />
      </div>

      <div style={{ width: '100%', maxWidth: 1100, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 1, padding: '2rem' }}>
        
        {/* Left - Branding */}
        <div className="animate-slideInLeft" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '2rem', borderRadius: '24px', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{
                width: 64, height: 64, borderRadius: 20,
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 40px rgba(59,130,246,0.5)',
                animation: 'float 6s ease-in-out infinite'
              }}>
                <Heart size={32} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '2.5rem', fontWeight: 900, fontFamily: 'Outfit', background: 'linear-gradient(135deg, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>MedAI</div>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8', letterSpacing: '1px' }}>INTELLIGENT HEALTHCARE</div>
              </div>
            </div>
            <h1 style={{ fontSize: '3rem', lineHeight: 1.1, marginBottom: '1rem', color: '#ffffff' }}>
              Your Health,<br />
              <span style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Elevated.</span>
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1.1rem', lineHeight: 1.6 }}>
              Experience the next generation of healthcare. AI-powered diagnostics, predictive health analytics, and seamless medical care.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { icon: Stethoscope, label: 'AI Symptom Analyzer', desc: 'Instant diagnostic insights', color: '#0ea5e9' },
              { icon: Brain, label: 'Predictive Intelligence', desc: 'ML-powered risk assessment', color: '#8b5cf6' },
            ].map(({ icon: Icon, label, desc, color }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem', background: 'rgba(255,255,255,0.03)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.05)', transition: 'transform 0.3s ease', cursor: 'pointer' }} className="hover-scale">
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={24} color={color} />
                </div>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: '#f8fafc' }}>{label}</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Login Form */}
        <div className="auth-card animate-slideInRight" style={{ padding: '3rem', background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(20px)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
          
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#ffffff' }}>Welcome back</h2>
            <p style={{ color: '#94a3b8', fontSize: '1rem' }}>Sign in with your real account</p>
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
                Accounts are stored locally in the browser's localStorage. Real Google login is simulated.
              </div>
            </div>
          )}

          {/* Error Message */}
          {authError && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '12px', marginBottom: '1.5rem', color: '#fca5a5', fontSize: '0.9rem' }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" style={{ color: '#cbd5e1' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input
                  type="email"
                  className="form-input"
                  style={{ paddingLeft: '3rem', height: '3.5rem', background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '12px' }}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  id="login-email"
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" style={{ color: '#cbd5e1' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-input"
                  style={{ paddingLeft: '3rem', paddingRight: '3rem', height: '3.5rem', background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '12px' }}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  id="login-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-0.5rem', marginBottom: '2rem' }}>
              <a href="#" style={{ fontSize: '0.875rem', color: '#3b82f6', textDecoration: 'none' }}>Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading || googleLoading} style={{ height: '3.5rem', borderRadius: '12px', background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', border: 'none', color: 'white', fontSize: '1.1rem', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', transition: 'all 0.3s ease' }}>
              {loading ? (
                <>
                  <span className="animate-spin" style={{ width: 20, height: 20, border: '3px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block' }} />
                  Signing in...
                </>
              ) : (
                <>Sign In <ArrowRight size={20} /></>
              )}
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', margin: '2rem 0', color: '#64748b' }}>
               <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
               <span style={{ padding: '0 1rem', fontSize: '0.85rem' }}>OR CONTINUE WITH</span>
               <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
            </div>
            
            {/* ✅ REAL Google Login Button */}
            <button 
              type="button" 
              className="w-full" 
              onClick={handleGoogleLogin}
              disabled={loading || googleLoading}
              style={{ height: '3.5rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontSize: '1rem', fontWeight: 500, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', transition: 'all 0.3s ease', opacity: (loading || googleLoading) ? 0.7 : 1 }}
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
                  Continue with Google
                </>
              )}
            </button>

            <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.95rem', color: '#94a3b8' }}>
              Don't have an account?{' '}
              <a href="/register" style={{ color: '#3b82f6', fontWeight: 600, textDecoration: 'none' }}>Create account</a>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }
        .hover-scale:hover {
          transform: scale(1.02);
          background: rgba(255,255,255,0.08) !important;
        }
        @media (max-width: 900px) { 
          .auth-page > div:nth-child(2) { grid-template-columns: 1fr !important; padding: 1rem; } 
          .auth-page > div:nth-child(2) > div:first-child { display: none; } 
        }
      `}</style>
    </div>
  );
}
