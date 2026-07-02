import React, { useState, useEffect } from 'react';
import { User, Heart, Droplets, Activity, Phone, Edit2, Save, Camera, AlertCircle, Settings, FileText, Calendar } from 'lucide-react';
import { mockUser, mockVitals, mockReports } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

export default function PatientProfile() {
  const { user, updateUserProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('personal'); // 'personal', 'medical', 'settings'
  const [editing, setEditing] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  const calculateAge = (dobString) => {
    if (!dobString) return 32; // Default mock fallback
    const birthDate = new Date(dobString);
    const difference = Date.now() - birthDate.getTime();
    const ageDate = new Date(difference);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const [form, setForm] = useState(() => {
    if (user) {
      return {
        ...mockUser,
        ...user,
        age: user.dob ? calculateAge(user.dob) : mockUser.age,
      };
    }
    return mockUser;
  });

  useEffect(() => {
    if (user) {
      setForm({
        ...mockUser,
        ...user,
        age: user.dob ? calculateAge(user.dob) : mockUser.age,
      });
    }
  }, [user]);

  const handleToggleEdit = async () => {
    if (editing) {
      setSaveLoading(true);
      // Persist changes to Firebase or Local storage
      await updateUserProfile({
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        bloodGroup: form.bloodGroup,
        gender: form.gender,
        dob: form.dob,
        height: form.height,
        weight: form.weight,
        conditions: form.conditions,
        allergies: form.allergies,
        emergencyContact: form.emergencyContact || mockUser.emergencyContact,
      });
      setSaveLoading(false);
    }
    setEditing(!editing);
  };

  const infoItems = [
    { label: 'Blood Group', value: form.bloodGroup || 'Not specified', icon: Droplets, color: '#ef4444' },
    { label: 'Age', value: form.age ? `${form.age} years` : 'Not specified', icon: User, color: '#3b82f6' },
    { label: 'Gender', value: form.gender || 'Not specified', icon: User, color: '#8b5cf6' },
    { label: 'Phone', value: form.phone || 'Not specified', icon: Phone, color: '#10b981' },
  ];

  return (
    <div className="animate-fadeIn" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div className="page-header-actions" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem', color: '#f8fafc' }}>My Profile</h1>
          <p style={{ color: '#94a3b8' }}>Manage your personal details and health records</p>
        </div>
        <button 
          className={`btn ${editing ? 'btn-success' : 'btn-primary'}`} 
          onClick={handleToggleEdit} 
          disabled={saveLoading}
          style={{ padding: '0.75rem 1.5rem', borderRadius: '12px', opacity: saveLoading ? 0.7 : 1 }}
        >
          {saveLoading ? (
            <>Saving...</>
          ) : editing ? (
            <><Save size={18} style={{marginRight: '8px'}} /> Save Changes</>
          ) : (
            <><Edit2 size={18} style={{marginRight: '8px'}} /> Edit Profile</>
          )}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.5fr', gap: '2rem', alignItems: 'start' }}>
        {/* Left Side: Profile Card & Vitals */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ padding: '2rem 1.5rem', textAlign: 'center', background: 'rgba(30, 41, 59, 0.7)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px' }}>
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1.5rem' }}>
              <div style={{ width: 110, height: 110, borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 800, boxShadow: '0 0 30px rgba(59,130,246,0.3)', margin: '0 auto', color: 'white' }}>
                {form.avatar || 'U'}
              </div>
              {editing && (
                <button style={{ position: 'absolute', bottom: 0, right: 0, width: 36, height: 36, borderRadius: '50%', background: '#3b82f6', border: '3px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Camera size={16} color="white" />
                </button>
              )}
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: '#f8fafc' }}>{form.name}</h2>
            <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem' }}>{form.email}</div>
            <div style={{ display: 'inline-block', padding: '0.4rem 1.25rem', background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '20px', fontSize: '0.85rem', color: '#60a5fa', fontWeight: 600 }}>
              Verified {form.role ? form.role.charAt(0).toUpperCase() + form.role.slice(1) : 'Patient'}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
              {infoItems.map(item => (
                <div key={item.label} style={{ padding: '1rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', justifyContent: 'center' }}>
                    <item.icon size={16} color={item.color} />
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>{item.label}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: item.color }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Animated Tabs & Content */}
        <div>
          {/* Tabs Navigation */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', background: 'rgba(30, 41, 59, 0.5)', padding: '0.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
            {[
              { id: 'personal', label: 'Personal Details', icon: User },
              { id: 'medical', label: 'Medical History', icon: Activity },
              { id: 'settings', label: 'Account Settings', icon: Settings },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: 1, padding: '0.875rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 600, transition: 'all 0.3s ease', cursor: 'pointer', border: 'none',
                  background: activeTab === tab.id ? 'rgba(59,130,246,0.15)' : 'transparent',
                  color: activeTab === tab.id ? '#60a5fa' : '#94a3b8'
                }}
              >
                <tab.icon size={18} /> {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="card" style={{ padding: '2.5rem', background: 'rgba(30, 41, 59, 0.7)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', minHeight: '500px' }}>
            
            {activeTab === 'personal' && (
              <div className="animate-fadeIn">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={20} color="#3b82f6" /> {editing ? 'Edit Personal Information' : 'Personal Information'}
                </h3>
                
                {editing ? (
                  <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div>
                        <label className="form-label" style={{ color: '#cbd5e1' }}>First Name</label>
                        <input className="form-input" style={{ background: 'rgba(15, 23, 42, 0.5)' }} value={form.name.split(' ')[0]} onChange={e => setForm({...form, name: `${e.target.value} ${form.name.split(' ').slice(1).join(' ')}`})} />
                      </div>
                      <div>
                        <label className="form-label" style={{ color: '#cbd5e1' }}>Last Name</label>
                        <input className="form-input" style={{ background: 'rgba(15, 23, 42, 0.5)' }} value={form.name.split(' ').slice(1).join(' ')} onChange={e => setForm({...form, name: `${form.name.split(' ')[0]} ${e.target.value}`})} />
                      </div>
                    </div>
                    <div>
                      <label className="form-label" style={{ color: '#cbd5e1' }}>Email</label>
                      <input type="email" className="form-input" style={{ background: 'rgba(15, 23, 42, 0.5)' }} value={form.email} onChange={e => setForm({...form, email: e.target.value})} disabled />
                    </div>
                    <div>
                      <label className="form-label" style={{ color: '#cbd5e1' }}>Phone</label>
                      <input className="form-input" style={{ background: 'rgba(15, 23, 42, 0.5)' }} value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                    </div>
                    <div>
                      <label className="form-label" style={{ color: '#cbd5e1' }}>Address</label>
                      <input className="form-input" style={{ background: 'rgba(15, 23, 42, 0.5)' }} value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div>
                        <label className="form-label" style={{ color: '#cbd5e1' }}>Date of Birth</label>
                        <input type="date" className="form-input" style={{ background: 'rgba(15, 23, 42, 0.5)' }} value={form.dob || ''} onChange={e => setForm({...form, dob: e.target.value})} />
                      </div>
                      <div>
                        <label className="form-label" style={{ color: '#cbd5e1' }}>Gender</label>
                        <select className="form-select" style={{ background: 'rgba(15, 23, 42, 0.5)', color: 'white' }} value={form.gender || ''} onChange={e => setForm({...form, gender: e.target.value})}>
                          <option value="">Select</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {[
                      { label: 'Full Name', value: form.name },
                      { label: 'Email', value: form.email },
                      { label: 'Phone', value: form.phone || 'Not specified' },
                      { label: 'Address', value: form.address || 'Not specified' },
                    ].map(item => (
                      <div key={item.label} style={{ padding: '1.25rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.375rem' }}>{item.label}</div>
                        <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f8fafc' }}>{item.value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'medical' && (
              <div className="animate-fadeIn">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Activity size={20} color="#10b981" /> Comprehensive Medical History
                </h3>
                
                <div style={{ display: 'grid', gap: '2rem' }}>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', marginBottom: '1rem' }}>Chronic Conditions</h4>
                    {editing ? (
                      <input 
                        className="form-input" 
                        style={{ background: 'rgba(15, 23, 42, 0.5)' }} 
                        placeholder="e.g. Hypertension, Diabetes (comma separated)" 
                        value={Array.isArray(form.conditions) ? form.conditions.join(', ') : form.conditions || ''} 
                        onChange={e => setForm({...form, conditions: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})} 
                      />
                    ) : (
                      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        {form.conditions && form.conditions.length > 0 ? (
                          form.conditions.map(c => <span key={c} style={{ padding: '0.5rem 1rem', background: 'rgba(245, 158, 11, 0.1)', color: '#fbbf24', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid rgba(245, 158, 11, 0.2)' }}>{c}</span>)
                        ) : (
                          <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>No conditions listed</span>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', marginBottom: '1rem' }}>Known Allergies</h4>
                    {editing ? (
                      <input 
                        className="form-input" 
                        style={{ background: 'rgba(15, 23, 42, 0.5)' }} 
                        placeholder="e.g. Penicillin, Pollen (comma separated)" 
                        value={typeof form.allergies === 'string' ? form.allergies : Array.isArray(form.allergies) ? form.allergies.join(', ') : form.allergies || ''} 
                        onChange={e => setForm({...form, allergies: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})} 
                      />
                    ) : (
                      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        {form.allergies && (Array.isArray(form.allergies) ? form.allergies : [form.allergies]).length > 0 ? (
                          (Array.isArray(form.allergies) ? form.allergies : typeof form.allergies === 'string' ? form.allergies.split(',').map(s => s.trim()).filter(Boolean) : []).map(a => (
                            <span key={a} style={{ padding: '0.5rem 1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid rgba(239, 68, 68, 0.2)' }}>{a}</span>
                          ))
                        ) : (
                          <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>No allergies listed</span>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', marginBottom: '1rem' }}>Emergency Contact</h4>
                    {editing ? (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                        <div>
                          <label className="form-label" style={{ color: '#cbd5e1' }}>Contact Name</label>
                          <input className="form-input" style={{ background: 'rgba(15, 23, 42, 0.5)' }} value={form.emergencyContact?.name || ''} onChange={e => setForm({...form, emergencyContact: { ...form.emergencyContact, name: e.target.value }})} />
                        </div>
                        <div>
                          <label className="form-label" style={{ color: '#cbd5e1' }}>Relation</label>
                          <input className="form-input" style={{ background: 'rgba(15, 23, 42, 0.5)' }} value={form.emergencyContact?.relation || ''} onChange={e => setForm({...form, emergencyContact: { ...form.emergencyContact, relation: e.target.value }})} />
                        </div>
                        <div>
                          <label className="form-label" style={{ color: '#cbd5e1' }}>Phone</label>
                          <input className="form-input" style={{ background: 'rgba(15, 23, 42, 0.5)' }} value={form.emergencyContact?.phone || ''} onChange={e => setForm({...form, emergencyContact: { ...form.emergencyContact, phone: e.target.value }})} />
                        </div>
                      </div>
                    ) : (
                      <div style={{ padding: '1.25rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#f8fafc', marginBottom: '0.25rem' }}>{form.emergencyContact?.name || 'Not specified'}</div>
                          <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{form.emergencyContact?.relation || ''}</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem 1rem', borderRadius: '10px', color: '#10b981', fontWeight: 600 }}>
                          <Phone size={16} /> {form.emergencyContact?.phone || 'N/A'}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="animate-fadeIn">
                 <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Settings size={20} color="#8b5cf6" /> Account Preferences
                </h3>
                
                <div style={{ display: 'grid', gap: '1rem' }}>
                   {['Two-Factor Authentication', 'Email Notifications', 'SMS Alerts', 'Data Privacy Settings'].map(setting => (
                     <div key={setting} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                       <div style={{ fontSize: '1.05rem', fontWeight: 500, color: '#e2e8f0' }}>{setting}</div>
                       <button className="btn btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Configure</button>
                     </div>
                   ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
