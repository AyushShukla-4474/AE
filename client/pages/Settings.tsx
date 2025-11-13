import * as React from "react";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { toast } from "@/hooks/use-toast";
import { Bell, Zap, Plug, ShieldCheck, Cpu } from "lucide-react";

const TABS = [
  "General",
  "Notifications",
  "Integrations",
  "Security",
  "AI Preferences",
  "Appearance",
  "About",
] as const;

type Tab = (typeof TABS)[number];

export default function Settings() {
  const [activeTab, setActiveTab] = useState<Tab>("General");
  const [isSaving, setIsSaving] = useState(false);

  // Mocked settings state
  const [defaultView, setDefaultView] = useState("Portfolio");
  const [language, setLanguage] = useState("English");
  const [timeZone, setTimeZone] = useState("Asia/Kolkata");
  const [currency, setCurrency] = useState("INR");
  const [portfolioMode, setPortfolioMode] = useState("Demo");
  const [autoLogout, setAutoLogout] = useState("15");

  // Notifications
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [digestWeekly, setDigestWeekly] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);

  // Integrations
  const [brokers, setBrokers] = useState([{
    id: 'zerodha', name: 'Zerodha', status: 'connected'
  }, { id: 'groww', name: 'Groww', status: 'syncing' }, { id: 'upstox', name: 'Upstox', status: 'coming-soon' }]);

  // AI Preferences
  const [aiPersonality, setAiPersonality] = useState('Analytical');
  const [marketFocus, setMarketFocus] = useState('Mixed');
  const [predictionHorizon, setPredictionHorizon] = useState('1M');
  const [showConfidence, setShowConfidence] = useState(true);
  const [insightTone, setInsightTone] = useState('Neutral');

  // Appearance
  const [themeMode, setThemeMode] = useState<'dark'|'light'|'auto'>('dark');
  const [accentColor, setAccentColor] = useState('Neon Green');
  const [graphAnim, setGraphAnim] = useState(true);
  const [fontScale, setFontScale] = useState('100');
  const [density, setDensity] = useState('Comfortable');

  useEffect(() => {
    document.title = "Settings - AlphaEdge";
    // load theme from localStorage
    try {
      const t = localStorage.getItem('ayush_ui_theme');
      if (t === 'light' || t === 'dark' || t === 'auto') setThemeMode(t);
    } catch (e) {}
  }, []);

  function playPulseSound() {
    try {
      const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = 440;
      g.gain.value = 0.02;
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      setTimeout(() => { o.stop(); try { ctx.close(); } catch(e){} }, 140);
    } catch(e) {}
  }

  const handleTestAlert = () => {
    if (soundEffects) playPulseSound();
    toast({ title: 'Demo alert sent', description: 'This is a test notification.' });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      // persist theme
      try { localStorage.setItem('ayush_ui_theme', themeMode); } catch(e){}
      toast({ title: 'Settings Updated ✅', description: 'Your settings have been saved.' });
    } catch (e) {
      toast({ title: 'Save failed', description: 'Unable to save settings.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (!window.confirm('Reset settings to defaults?')) return;
    // reset to defaults
    setDefaultView('Portfolio'); setLanguage('English'); setTimeZone('Asia/Kolkata'); setCurrency('INR'); setPortfolioMode('Demo'); setAutoLogout('15');
    setEmailAlerts(true); setPushAlerts(true); setSmsAlerts(false); setDigestWeekly(true); setSoundEffects(true);
    setAiPersonality('Analytical'); setMarketFocus('Mixed'); setPredictionHorizon('1M'); setShowConfidence(true); setInsightTone('Neutral');
    setThemeMode('dark'); setAccentColor('Neon Green'); setGraphAnim(true); setFontScale('100'); setDensity('Comfortable');
    toast({ title: 'Defaults restored', description: 'Settings reset to defaults.' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">⚙️ Settings</h1>
            <p className="text-sm text-muted-foreground">Control your AlphaEdge experience — privacy, notifications, integrations, and AI personalization.</p>
            <div style={{ height: 2, background: 'linear-gradient(90deg, rgba(111,255,155,0.12), transparent)', marginTop: 12, borderRadius: 2 }} />
          </div>

          <div className="flex items-center gap-3">
            <button onClick={handleTestAlert} className="px-4 py-2 rounded-md flex items-center gap-2" style={{ border: '1px solid rgba(111,255,155,0.08)', color: '#6fff9b', background: 'transparent' }}>
              <Bell className="w-4 h-4" /> Send Test Notification
            </button>
            <button onClick={handleSave} disabled={isSaving} className="px-4 py-2 rounded-md" style={{ background: 'linear-gradient(90deg,#6fff9b,#4ade80)', color: '#0d1117', fontWeight: 700 }}>{isSaving ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1 p-4 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
            <nav className="space-y-1">
              {TABS.map((t) => (
                <button key={t} onClick={() => setActiveTab(t)} className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-3 ${activeTab===t ? 'border-l-4' : ''}`} style={{ borderLeftColor: activeTab===t ? '#6fff9b' : 'transparent', color: activeTab===t ? '#fff' : '#b5b5b5' }}>
                  <span style={{ width: 8 }}>{activeTab===t ? '●' : ''}</span>
                  <span>{t}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Panel */}
          <main className="lg:col-span-3 space-y-6">
            {activeTab === 'General' && (
              <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
                <h3 className="text-lg font-semibold text-foreground">General</h3>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground">Default Dashboard View</label>
                    <select value={defaultView} onChange={(e)=>setDefaultView(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>Portfolio</option>
                      <option>Insights</option>
                      <option>Alerts</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Language</label>
                    <select value={language} onChange={(e)=>setLanguage(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>English</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Time Zone</label>
                    <select value={timeZone} onChange={(e)=>setTimeZone(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>Asia/Kolkata</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground">Currency Display</label>
                    <select value={currency} onChange={(e)=>setCurrency(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>INR</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Portfolio Mode</label>
                    <select value={portfolioMode} onChange={(e)=>setPortfolioMode(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>Demo</option>
                      <option>Live</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Auto-Logout (min)</label>
                    <select value={autoLogout} onChange={(e)=>setAutoLogout(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>5</option>
                      <option>15</option>
                      <option>30</option>
                    </select>
                  </div>
                </div>

              </div>
            )}

            {activeTab === 'Notifications' && (
              <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
                <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
                <div className="mt-4 space-y-3 text-sm">
                  <label className="flex items-center justify-between">
                    <span className="text-muted-foreground">Email Alerts — PnL Reports, Sector Changes</span>
                    <input type="checkbox" checked={emailAlerts} onChange={(e)=>setEmailAlerts(e.target.checked)} />
                  </label>

                  <label className="flex items-center justify-between">
                    <span className="text-muted-foreground">Push Notifications — Important AI Insights</span>
                    <input type="checkbox" checked={pushAlerts} onChange={(e)=>setPushAlerts(e.target.checked)} />
                  </label>

                  <label className="flex items-center justify-between">
                    <span className="text-muted-foreground">SMS Alerts — Trade Signals</span>
                    <input type="checkbox" checked={smsAlerts} onChange={(e)=>setSmsAlerts(e.target.checked)} />
                  </label>

                  <label className="flex items-center justify-between">
                    <span className="text-muted-foreground">AI Insights Digest (Weekly)</span>
                    <input type="checkbox" checked={digestWeekly} onChange={(e)=>setDigestWeekly(e.target.checked)} />
                  </label>

                  <label className="flex items-center justify-between">
                    <span className="text-muted-foreground">Sound Effects</span>
                    <input type="checkbox" checked={soundEffects} onChange={(e)=>setSoundEffects(e.target.checked)} />
                  </label>

                  <div className="mt-4">
                    <button onClick={handleTestAlert} className="px-4 py-2 rounded-md" style={{ border: '1px solid rgba(111,255,155,0.08)', color: '#6fff9b', background: 'transparent' }}>Send Test Notification</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Integrations' && (
              <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
                <h3 className="text-lg font-semibold text-foreground">Integrations</h3>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between"><div>Zerodha</div><div style={{ color: '#10B981' }}>Connected ✅</div></div>
                  <div className="flex items-center justify-between"><div>Groww</div><div style={{ color: '#F59E0B' }}>Syncing ⚙️</div></div>
                  <div className="flex items-center justify-between"><div>Upstox</div><div style={{ color: '#9aa0ab' }}>Coming Soon</div></div>

                  <div className="mt-4">
                    <button className="px-4 py-2 rounded-md" style={{ background: 'linear-gradient(90deg,#6fff9b,#4ade80)', color: '#0d1117' }}>Add New Integration</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Security' && (
              <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
                <h3 className="text-lg font-semibold text-foreground">Security</h3>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between"><div>Two-Factor Authentication</div><div style={{ color: '#10B981' }}>Enabled</div></div>
                  <div className="flex items-center justify-between"><div>Login Alerts</div><div style={{ color: '#10B981' }}>Enabled</div></div>
                  <div className="flex items-center justify-between"><div>Active Devices</div><div>3</div></div>
                  <div className="flex items-center justify-between"><div>Last Login</div><div>11 Nov 2025, 14:07 IST</div></div>

                  <div className="mt-4 space-y-2">
                    <button className="w-full px-3 py-2 rounded-md" style={{ background: 'linear-gradient(90deg,#6fff9b,#4ade80)', color: '#0d1117' }}>Change Password</button>
                    <button onClick={() => { if (!window.confirm('Logout from all devices?')) return; toast({ title: 'Logged out of all devices' }); }} className="w-full px-3 py-2 rounded-md" style={{ border: '1px solid rgba(239,68,68,0.12)', background: 'transparent', color: '#EF4444' }}>Logout from All Devices</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'AI Preferences' && (
              <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
                <h3 className="text-lg font-semibold text-foreground">AI Preferences</h3>
                <div className="mt-4 space-y-4 text-sm">
                  <div>
                    <label className="text-xs text-muted-foreground">AI Personality</label>
                    <select value={aiPersonality} onChange={(e)=>setAiPersonality(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>Analytical</option>
                      <option>Insightful</option>
                      <option>Conservative</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Market Focus</label>
                    <select value={marketFocus} onChange={(e)=>setMarketFocus(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>Global</option>
                      <option>India</option>
                      <option>US</option>
                      <option>Mixed</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Prediction Horizon</label>
                    <select value={predictionHorizon} onChange={(e)=>setPredictionHorizon(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>1D</option>
                      <option>1W</option>
                      <option>1M</option>
                      <option>3M</option>
                      <option>1Y</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between"><div>Confidence Display</div><div><input type="checkbox" checked={showConfidence} onChange={(e)=>setShowConfidence(e.target.checked)} /></div></div>
                  <div>
                    <label className="text-xs text-muted-foreground">Insight Tone</label>
                    <select value={insightTone} onChange={(e)=>setInsightTone(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>Neutral</option>
                      <option>Bold</option>
                      <option>Educational</option>
                    </select>
                  </div>

                </div>
              </div>
            )}

            {activeTab === 'Appearance' && (
              <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
                <h3 className="text-lg font-semibold text-foreground">Appearance</h3>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground">Theme Mode</label>
                    <select value={themeMode} onChange={(e)=>{ setThemeMode(e.target.value as any); try{ localStorage.setItem('ayush_ui_theme', e.target.value);}catch(e){} }} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option value="dark">Dark</option>
                      <option value="light">Light</option>
                      <option value="auto">Auto</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Accent Color</label>
                    <select value={accentColor} onChange={(e)=>setAccentColor(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>Neon Green</option>
                      <option>Cyan</option>
                      <option>Purple</option>
                      <option>Gold</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Graph Animation</label>
                    <input type="checkbox" checked={graphAnim} onChange={(e)=>setGraphAnim(e.target.checked)} />
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Font Scaling</label>
                    <select value={fontScale} onChange={(e)=>setFontScale(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>90</option>
                      <option>100</option>
                      <option>110</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">UI Density</label>
                    <select value={density} onChange={(e)=>setDensity(e.target.value)} className="w-full p-3 rounded-md mt-1" style={{ background: '#0d1117', color: '#fff' }}>
                      <option>Compact</option>
                      <option>Comfortable</option>
                      <option>Spacious</option>
                    </select>
                  </div>

                </div>
              </div>
            )}

            {activeTab === 'About' && (
              <div className="p-6 rounded-2xl" style={{ background: '#1a1f2e', border: '1px solid #2d3344' }}>
                <h3 className="text-lg font-semibold text-foreground">About</h3>
                <div className="mt-4 text-sm text-muted-foreground space-y-2">
                  <div>App Version: 2.5.8</div>
                  <div>Build: #AE-1125</div>
                  <div>License: AlphaEdge © 2025 FinSentinel</div>
                  <div>Support: support@alphaedge.ai</div>
                  <div>Data Partner: AlphaVault Network</div>
                  <div>Last Update: 11 Nov 2025</div>
                </div>
              </div>
            )}

          </main>
        </div>

        {/* Sticky bottom bar */}
        <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, background: 'rgba(13,17,23,0.8)', backdropFilter: 'blur(8px)', padding: 16, borderTop: '1px solid rgba(111,255,155,0.04)' }}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <button onClick={handleReset} className="px-4 py-2 rounded-md" style={{ border: '1px solid #b5b5b5', color: '#b5b5b5', background: 'transparent' }}>Reset to Defaults</button>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={handleSave} disabled={isSaving} className="px-4 py-2 rounded-md" style={{ background: isSaving ? 'rgba(111,255,155,0.2)' : 'linear-gradient(90deg,#6fff9b,#4ade80)', color: '#0d1117', fontWeight: 700 }}>{isSaving ? 'Saving...' : 'Save Changes'}</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
