import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { toast as toastFn } from '@/hooks/use-toast';
import { CheckCircle, ArrowLeft, User, Settings, Lock } from 'lucide-react';

export default function ProfileEdit() {
  const navigate = useNavigate();
  const { user, signup } = useAuth();

  // Form state
  const [name, setName] = useState(user?.name ?? '');
  const [username, setUsername] = useState('@' + ((user?.name ?? 'a').split(' ')[0].toLowerCase()));
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState('+91 ');
  const [dob, setDob] = useState('2005-06-10');
  const [pan, setPan] = useState('****P6709');
  const [linkedBank, setLinkedBank] = useState('HDFC Bank **** 6709');

  const [portfolioValue, setPortfolioValue] = useState('₹12,47,860');
  const [riskProfile, setRiskProfile] = useState('Balanced');
  const [preferredMarkets, setPreferredMarkets] = useState('India, US');
  const [subscribedSectors, setSubscribedSectors] = useState('FinTech, Pharma, Energy');
  const [dataRefresh, setDataRefresh] = useState('Real-Time');
  const [aiTone, setAiTone] = useState('Analytical');

  const [twoFaEnabled] = useState(true);
  const [activeDevices] = useState(2);
  const [lastLogin] = useState('2 hours ago');

  const [isSaving, setIsSaving] = useState(false);

  const initialState = useMemo(
    () => ({ name, username, email, phone, dob, pan, linkedBank, portfolioValue, riskProfile, preferredMarkets, subscribedSectors, dataRefresh, aiTone }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    document.title = 'Edit Profile - AlphaEdge';
  }, []);

  const computeCompletion = () => {
    let filled = 0;
    const total = 8;
    if (name) filled++;
    if (email) filled++;
    if (phone) filled++;
    if (dob) filled++;
    if (pan) filled++;
    if (linkedBank) filled++;
    if (portfolioValue) filled++;
    if (preferredMarkets) filled++;
    return Math.round((filled / total) * 100);
  };

  const completion = computeCompletion();

  const dirty = useMemo(() => {
    return (
      name !== (user?.name ?? '') ||
      email !== (user?.email ?? '') ||
      username !== ('@' + ((user?.name ?? 'a').split(' ')[0].toLowerCase())) ||
      phone !== '+91 ' ||
      dob !== '2005-06-10' ||
      pan !== '****P6709' ||
      linkedBank !== 'HDFC Bank **** 6709'
    );
  }, [name, email, username, phone, dob, pan, linkedBank, user]);

  const handleCancel = () => {
    if (dirty && !window.confirm('Discard unsaved changes?')) return;
    navigate('/profile');
  };

  const handleSave = async () => {
    // Basic client-side validation
    if (!name || !email) {
      toastFn({ title: 'Missing fields', description: 'Please provide name and email.' });
      return;
    }

    setIsSaving(true);
    try {
      // Mock saving delay
      await new Promise((r) => setTimeout(r, 900));

      // Optionally update AuthContext via signup mock to persist user (not ideal)
      // signup(name, email, ''); // commented: signup creates a new mock user in context

      toastFn({ title: 'Profile Updated ✅', description: 'Your profile changes have been saved.' });
      setTimeout(() => navigate('/profile'), 600);
    } catch (e) {
      toastFn({ title: 'Save failed', description: 'An error occurred while saving your profile.' });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <button onClick={() => navigate('/profile')} className="inline-flex items-center gap-2 text-muted-foreground mb-2">
              <ArrowLeft className="w-4 h-4" /> Back to Profile
            </button>
            <h1 className="text-3xl font-bold text-foreground">Edit Your Profile</h1>
            <p className="text-sm text-muted-foreground mt-1">Update your details and let AlphaEdge recalibrate your AI insights in real time.</p>
            <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(111,255,155,0.12), transparent)', marginTop: 12 }} />
          </div>

          <div style={{ textAlign: 'right' }}>
            <div className="text-sm text-muted-foreground">Profile Completion</div>
            <div style={{ marginTop: 6, width: 180, height: 10, background: '#0d1117', borderRadius: 999, border: '1px solid rgba(111,255,155,0.06)', overflow: 'hidden' }}>
              <div style={{ width: `${completion}%`, height: '100%', background: 'linear-gradient(90deg,#6fff9b,#4ade80)', transition: 'width 300ms ease' }} />
            </div>
            <div className="text-sm text-muted-foreground mt-1">{completion}% complete</div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel */}
          <div>
            <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
              <div className="flex items-center gap-4">
                <div style={{ padding: 6, borderRadius: 999, background: 'linear-gradient(90deg,#6fff9b,#4ade80)' }}>
                  <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#0d1117', display: 'grid', placeItems: 'center' }}>
                    <User className="w-6 h-6" style={{ color: '#6fff9b' }} />
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: '#fff' }}>{user?.name ?? 'Ayush Shukla'}</div>
                  <div className="text-sm text-muted-foreground">AI Financial Analyst | Tier-1 Investor</div>
                  <div className="text-sm text-muted-foreground mt-2">{user?.email ?? 'ayushshukla0700@gmail.com'}</div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <label className="text-sm text-muted-foreground">Full Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.06)', color: '#fff', outline: 'none' }} />

                <label className="text-sm text-muted-foreground">Username</label>
                <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.06)', color: '#fff' }} />

                <label className="text-sm text-muted-foreground">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.06)', color: '#fff' }} />

                <label className="text-sm text-muted-foreground">Phone</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.06)', color: '#fff' }} />

                <label className="text-sm text-muted-foreground">Date of Birth</label>
                <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.06)', color: '#fff' }} />

                <label className="text-sm text-muted-foreground">Linked PAN</label>
                <input value={pan} onChange={(e) => setPan(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.06)', color: '#fff' }} />

                <label className="text-sm text-muted-foreground">Linked Bank</label>
                <input value={linkedBank} onChange={(e) => setLinkedBank(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.06)', color: '#fff' }} />

              </div>
            </div>
          </div>

          {/* Middle Panel */}
          <div className="lg:col-span-1">
            <div className="p-6 rounded-2xl mb-6" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
              <h3 className="text-lg font-semibold text-foreground">Investment Profile</h3>
              <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-muted-foreground">
                <div>
                  <label className="text-xs">Portfolio Value</label>
                  <input value={portfolioValue} onChange={(e) => setPortfolioValue(e.target.value)} className="w-full p-3 rounded-md text-foreground" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.04)' }} />
                </div>
                <div>
                  <label className="text-xs">Risk Profile</label>
                  <select value={riskProfile} onChange={(e) => setRiskProfile(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', color: '#fff' }}>
                    <option>Conservative</option>
                    <option>Balanced</option>
                    <option>Aggressive</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs">Preferred Markets</label>
                  <input value={preferredMarkets} onChange={(e) => setPreferredMarkets(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.04)', color: '#fff' }} />
                </div>
                <div>
                  <label className="text-xs">Subscribed Sectors</label>
                  <input value={subscribedSectors} onChange={(e) => setSubscribedSectors(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', border: '1px solid rgba(111,255,155,0.04)', color: '#fff' }} />
                </div>
                <div>
                  <label className="text-xs">Data Refresh Rate</label>
                  <select value={dataRefresh} onChange={(e) => setDataRefresh(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', color: '#fff' }}>
                    <option>Real-Time</option>
                    <option>5 min</option>
                    <option>Hourly</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs">AI Agent Tone</label>
                  <select value={aiTone} onChange={(e) => setAiTone(e.target.value)} className="w-full p-3 rounded-md" style={{ background: '#0d1117', color: '#fff' }}>
                    <option>Analytical</option>
                    <option>Predictive</option>
                    <option>Neutral Tone</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
              <h3 className="text-lg font-semibold text-foreground">AI Personalization</h3>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground">
                <div>
                  <div className="flex items-center justify-between"><div>Risk Appetite</div><div className="text-foreground">{riskProfile}</div></div>
                  <input type="range" min={1} max={10} defaultValue={6} className="w-full mt-2" />
                </div>

                <div>
                  <div>Market Focus</div>
                  <div className="mt-2 flex gap-2 flex-wrap"><span className="px-3 py-1 rounded-full" style={{ background: '#0f172a', color: '#6fff9b' }}>Stocks</span><span className="px-3 py-1 rounded-full" style={{ background: '#0f172a', color: '#9aa0ab' }}>Crypto</span><span className="px-3 py-1 rounded-full" style={{ background: '#0f172a', color: '#9aa0ab' }}>Commodities</span></div>
                </div>

                <div>
                  <div className="flex items-center justify-between"><div>Notification Preferences</div><div className="text-foreground">Enabled</div></div>
                </div>

                <div>
                  <div>Prediction Horizon</div>
                  <div className="mt-2 flex gap-2"><button className="px-3 py-1 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.08)', background: 'transparent', color: '#6fff9b' }}>Short-Term</button><button className="px-3 py-1 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.04)', background: 'transparent', color: '#9aa0ab' }}>Mid-Term</button><button className="px-3 py-1 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.04)', background: 'transparent', color: '#9aa0ab' }}>Long-Term</button></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div>
            <div className="p-6 rounded-2xl mb-6" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
              <h3 className="text-lg font-semibold text-foreground">Security & Trust</h3>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center justify-between"><div>2FA Authentication</div><div className="text-foreground">{twoFaEnabled ? 'Enabled' : 'Disabled'}</div></div>
                <div className="flex items-center justify-between"><div>Login Alerts</div><div className="text-foreground">Enabled</div></div>
                <div className="flex items-center justify-between"><div>Active Devices</div><div className="text-foreground">{activeDevices}</div></div>
                <div className="flex items-center justify-between"><div>Last Login</div><div className="text-foreground">{lastLogin}</div></div>
                <div className="mt-4 space-y-2">
                  <button onClick={() => navigate('/profile/change-password')} className="w-full px-3 py-2 rounded-md" style={{ background: 'linear-gradient(135deg,#6fff9b,#4ade80)', color: '#0d1117' }}>Update Password</button>
                  <button onClick={() => {
                    if (!window.confirm('Are you sure you want to deactivate your account?')) return;
                    toastFn({ title: 'Account deactivated' });
                  }} className="w-full px-3 py-2 rounded-md" style={{ border: '1px solid rgba(239,68,68,0.12)', background: 'transparent', color: '#EF4444' }}>Deactivate Account</button>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
              <h3 className="text-lg font-semibold text-foreground">Verification & Compliance</h3>
              <div className="mt-4 text-sm text-muted-foreground space-y-2">
                <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-accent-green" /> KYC Status: Verified</div>
                <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-accent-green" /> Data encrypted via AlphaVault SecureChain</div>
                <div className="flex items-center gap-2"><Settings className="w-4 h-4 text-accent-green" /> SEBI Registered Advisor Connected</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky bottom bar */}
      <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, background: 'rgba(13,17,23,0.8)', backdropFilter: 'blur(8px)', padding: 16, borderTop: '1px solid rgba(111,255,155,0.04)' }}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <button onClick={handleCancel} className="px-4 py-2 rounded-md" style={{ border: '1px solid #b5b5b5', color: '#b5b5b5', background: 'transparent' }}>← Cancel</button>
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => { if (dirty && !window.confirm('Discard changes?')) return; navigate('/profile'); }} className="px-4 py-2 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.12)', color: '#6fff9b', background: 'transparent' }}>Discard</button>
            <button onClick={handleSave} disabled={isSaving} className="px-4 py-2 rounded-md" style={{ background: isSaving ? 'rgba(111,255,155,0.2)' : 'linear-gradient(90deg,#6fff9b,#4ade80)', color: '#0d1117', fontWeight: 700 }}>{isSaving ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
