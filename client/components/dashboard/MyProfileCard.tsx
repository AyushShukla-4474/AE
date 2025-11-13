import * as React from "react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { CheckCircle, Settings, User, Sparkles } from 'lucide-react';

export function MyProfileCard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Mocked profile details (replace with real data from backend)
  const kycVerified = true;
  const portfolioWorth = 1247860;
  const sectorsFollowed = 8;
  const aiSubscriptions = 3;
  const riskProfile = { label: 'Balanced', color: '#10B981' };

  const sparkData = [0, 2, 1, 3, 4, 3, 5, 4, 6, 5];
  const max = Math.max(...sparkData);
  const points = sparkData.map((v, i) => `${(i / (sparkData.length - 1)) * 100},${100 - (v / max) * 100}`);

  return (
    <div
      className="p-4 rounded-lg"
      style={{
        background: '#1a1f2e',
        border: '1px solid #2d3344',
        borderRadius: 16,
        boxShadow: '0 0 0 rgba(0,0,0,0)',
        transition: 'box-shadow 200ms ease',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 12px rgba(111,255,155,0.25)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 rgba(0,0,0,0)';
      }}
    >
      <div className="flex items-center gap-4">
        <div style={{ position: 'relative' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', padding: 4, background: 'linear-gradient(90deg,#6fff9b,#4ade80)' }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#0d1117', display: 'grid', placeItems: 'center' }}>
              <User className="w-6 h-6" style={{ color: '#6fff9b' }} />
            </div>
          </div>
          {kycVerified && (
            <div style={{ position: 'absolute', right: -6, bottom: -6, background: '#0d1117', borderRadius: 10, padding: 4, border: '1px solid rgba(111,255,155,0.12)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle className="w-4 h-4" style={{ color: '#10B981' }} />
                <small style={{ color: '#10B981', fontSize: 11 }}>Alpha Verified</small>
              </span>
            </div>
          )}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontWeight: 700, color: '#ffffff' }}>{user?.name ?? 'Ayush Shukla'}</div>
              <div style={{ color: '#9aa0ab', fontSize: 12, marginTop: 4 }}>AI Financial Analyst | Tier-1 Investor</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#9aa0ab', fontSize: 12 }}>{user?.email ?? 'ayushshukla0700@gmail.com'}</div>
            </div>
          </div>

          <div style={{ marginTop: 12, borderTop: '1px solid #2a3040', paddingTop: 12 }}>
            <div className="grid grid-cols-2 gap-2">
              <div style={{ borderBottom: '1px solid #2a3040', paddingBottom: 8 }}>
                <div style={{ fontSize: 12, color: '#9aa0ab' }}>Portfolio Worth</div>
                <div style={{ fontWeight: 700, color: '#ffffff' }}>₹{portfolioWorth.toLocaleString()}</div>
              </div>
              <div style={{ borderBottom: '1px solid #2a3040', paddingBottom: 8 }}>
                <div style={{ fontSize: 12, color: '#9aa0ab' }}>Sectors Followed</div>
                <div style={{ fontWeight: 700, color: '#ffffff' }}>{sectorsFollowed}</div>
              </div>

              <div style={{ borderTop: '1px solid #2a3040', paddingTop: 8 }}>
                <div style={{ fontSize: 12, color: '#9aa0ab' }}>AI Predictions Subscribed</div>
                <div style={{ fontWeight: 700, color: '#ffffff' }}>{aiSubscriptions}</div>
              </div>

              <div style={{ borderTop: '1px solid #2a3040', paddingTop: 8 }}>
                <div style={{ fontSize: 12, color: '#9aa0ab' }}>Risk Profile</div>
                <div style={{ fontWeight: 700, color: riskProfile.color }}>{riskProfile.label} <span style={{ marginLeft: 6 }}>🟢</span></div>
              </div>
            </div>

            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
              <button onClick={() => navigate('/profile')} style={{ flex: 1, padding: '8px 12px', borderRadius: 10, border: '1px solid rgba(111,255,155,0.25)', background: 'transparent', color: '#6fff9b', fontWeight: 600 }}>
                View Full Profile
              </button>
              <button onClick={() => navigate('/settings')} style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid rgba(111,255,155,0.25)', background: 'transparent', color: '#6fff9b', fontWeight: 600 }}>
                <Settings className="w-4 h-4" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 8 }} /> Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mini Insight sparkline */}
      <div style={{ marginTop: 12 }}>
        <svg width="100%" height="48" viewBox="0 0 100 20" preserveAspectRatio="none">
          <polyline points={points.join(' ')} fill="none" stroke="#6fff9b" strokeWidth={1.5} strokeOpacity={0.9} strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
