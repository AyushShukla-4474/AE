import * as React from "react";
import { Navbar } from '@/components/Navbar';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ShieldCheck, Lock, Clock, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function Profile() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Mocked data
  const memberSince = 'Oct 2025';
  const investorLevel = 'Tier-1';
  const linkedBank = 'HDFC Bank **** 6709';
  const avgRiskScore = 6.2;
  const subscribedSectors = ['FinTech', 'Pharma', 'Energy', 'Infra'];
  const lastLogin = '2 hours ago';

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-foreground">Profile Page</h1>
        <p className="text-muted-foreground mt-2">Manage your account, security, and AI preferences</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          {/* Left Panel - Profile Overview */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid rgba(45,51,68,1)' }}>
              <div className="flex items-center gap-4">
                <div style={{ padding: 6, borderRadius: 999, background: 'linear-gradient(90deg,#6fff9b,#4ade80)' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#0d1117', display: 'grid', placeItems: 'center' }}>
                    <div className="text-2xl text-accent-green">{(user?.name ?? 'A').slice(0,1)}</div>
                  </div>
                </div>
                <div>
                  <div className="text-xl font-bold text-foreground">{user?.name ?? 'Ayush Shukla'}</div>
                  <div className="text-sm text-muted-foreground">Investor Level: {investorLevel}</div>
                  <div className="text-sm text-muted-foreground">Member Since: {memberSince}</div>
                  <div className="text-sm text-accent-green mt-2 flex items-center gap-2"><CheckCircle className="w-4 h-4" />Verified</div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground">Full Name</label>
                  <div className="mt-1 text-foreground">{user?.name ?? 'Ayush Shukla'}</div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Username</label>
                  <div className="mt-1 text-foreground">@ayush</div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Email</label>
                  <div className="mt-1 text-foreground">{user?.email ?? 'ayushshukla0700@gmail.com'}</div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Phone Number</label>
                  <div className="mt-1 text-foreground">+91 ••• ••• 6709</div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Linked PAN</label>
                  <div className="mt-1 text-foreground">ABCDE1234F (masked)</div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Linked Bank</label>
                  <div className="mt-1 text-foreground">{linkedBank}</div>
                </div>

                <div className="mt-4 flex gap-3">
                  <button onClick={() => navigate('/profile/edit')} className="px-4 py-2 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.2)', background: 'transparent', color: '#6fff9b' }}>Edit Profile</button>
                  <button onClick={() => navigate('/settings')} className="px-4 py-2 rounded-md" style={{ background: 'linear-gradient(135deg,#6fff9b,#4ade80)', color: '#0d1117' }}>Settings</button>
                </div>
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid rgba(45,51,68,1)' }}>
              <h3 className="text-lg font-semibold text-foreground">Activity Timeline</h3>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-accent-green">●</div>
                  <div>
                    <div className="text-foreground">Connected AlphaVault</div>
                    <div className="text-muted-foreground text-xs">2 days ago</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 text-accent-green">●</div>
                  <div>
                    <div className="text-foreground">Subscribed to AI Sector Reports</div>
                    <div className="text-muted-foreground text-xs">1 week ago</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 text-yellow-400">●</div>
                  <div>
                    <div className="text-foreground">Modified Notification Preferences</div>
                    <div className="text-muted-foreground text-xs">3 weeks ago</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Middle Panel - Financial & AI Preferences */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid rgba(45,51,68,1)' }}>
              <h3 className="text-lg font-semibold text-foreground">Investment Overview</h3>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <div>Portfolio Value</div>
                  <div className="text-foreground font-bold">₹12,47,860</div>
                </div>
                <div>
                  <div>Average Risk Score</div>
                  <div className="text-foreground font-bold">{avgRiskScore}/10</div>
                </div>

                <div>
                  <div>AI Alerts Enabled</div>
                  <div className="text-foreground font-bold">Yes</div>
                </div>

                <div>
                  <div>Subscribed Sectors</div>
                  <div className="text-foreground font-bold">{subscribedSectors.join(', ')}</div>
                </div>

                <div>
                  <div>Preferred Market Region</div>
                  <div className="text-foreground font-bold">India, US</div>
                </div>

                <div>
                  <div>Data Refresh Frequency</div>
                  <div className="text-foreground font-bold">Real-Time (AI Sync)</div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid rgba(45,51,68,1)' }}>
              <h3 className="text-lg font-semibold text-foreground">AI Personalization</h3>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground">
                <div>
                  <div className="flex items-center justify-between"><div>Risk Appetite</div><div className="text-foreground">Balanced</div></div>
                  <input type="range" min={1} max={10} defaultValue={6} className="w-full mt-2" />
                </div>

                <div>
                  <div>Market Focus</div>
                  <div className="mt-2 flex gap-2 flex-wrap"><span className="px-3 py-1 rounded-full" style={{ background: '#0f172a', color: '#6fff9b' }}>Stock</span><span className="px-3 py-1 rounded-full" style={{ background: '#0f172a', color: '#9aa0ab' }}>Crypto</span></div>
                </div>

                <div>
                  <div className="flex items-center justify-between"><div>Notification Preferences</div><div className="text-foreground">Enabled</div></div>
                </div>

                <div>
                  <div>AI Agent Style</div>
                  <select className="mt-2 w-full p-2 rounded-md" style={{ background: '#0d1117', color: '#fff' }}>
                    <option>Analytical</option>
                    <option>Predictive</option>
                    <option>Neutral Tone</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Security & Account Settings */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid rgba(45,51,68,1)' }}>
              <h3 className="text-lg font-semibold text-foreground">Security Controls</h3>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center justify-between"><div>2FA</div><div className="text-foreground">Enabled</div></div>
                <div className="flex items-center justify-between"><div>Active Devices</div><div className="text-foreground">2</div></div>
                <div className="flex items-center justify-between"><div>Last Login</div><div className="text-foreground">{lastLogin}</div></div>
                <div className="flex items-center justify-between"><div>Recovery Email</div><div className="text-foreground">Verified</div></div>

                <div className="mt-4 space-y-2">
                  <button className="w-full px-3 py-2 rounded-md" style={{ background: 'linear-gradient(135deg,#6fff9b,#4ade80)', color: '#0d1117' }}>Change Password</button>
                  <button className="w-full px-3 py-2 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.12)', background: 'transparent', color: '#6fff9b' }}>Export My Data</button>
                  <button className="w-full px-3 py-2 rounded-md" style={{ border: '1px solid rgba(239,68,68,0.12)', background: 'transparent', color: '#EF4444' }}>Deactivate Account</button>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid rgba(45,51,68,1)' }}>
              <h3 className="text-lg font-semibold text-foreground">Trusted & Compliance</h3>
              <div className="mt-4 text-sm text-muted-foreground space-y-2">
                <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-accent-green" /> SEBI Registered Advisor Connected</div>
                <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-accent-green" /> Data encrypted via AlphaVault SecureChain</div>
                <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent-green" /> AI Transparency Score: 98%</div>
              </div>
            </div>

            <div className="p-6 rounded-2xl text-center" style={{ background: '#1a1f2e', border: '1px solid rgba(45,51,68,1)' }}>
              <div className="text-sm text-muted-foreground">Quick Links</div>
              <div className="mt-3 flex flex-col gap-2">
                <button onClick={() => navigate('/dashboard')} className="px-3 py-2 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.12)', background: 'transparent', color: '#6fff9b' }}>Dashboard</button>
                <button onClick={() => navigate('/portfolio')} className="px-3 py-2 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.12)', background: 'transparent', color: '#6fff9b' }}>Portfolio</button>
                <button onClick={() => navigate('/reports')} className="px-3 py-2 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.12)', background: 'transparent', color: '#6fff9b' }}>Reports</button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
