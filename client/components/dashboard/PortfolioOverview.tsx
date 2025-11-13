import * as React from "react";
import { useState, useMemo, useEffect } from "react";
import { PieChart, Briefcase, Layers, Eye, BarChart3, Bell, Download, ArrowUpDown, TrendingUp, TrendingDown, Laptop, Landmark, Zap, Heart, Package } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const SECTORS = [
  { key: 'Technology', color: '#3B82F6', value: 35000, change: 2.5, icon: Laptop },
  { key: 'Banking', color: '#FFD700', value: 25000, change: -1.2, icon: Landmark },
  { key: 'Energy', color: '#F97316', value: 15000, change: 4.8, icon: Zap },
  { key: 'Healthcare', color: '#10B981', value: 12000, change: 1.1, icon: Heart },
  { key: 'Consumer', color: '#8B5CF6', value: 8000, change: 0.5, icon: Package },
  { key: 'Real Estate', color: '#EC4899', value: 5000, change: -2.4, icon: TrendingDown },
  { key: 'Other', color: '#64748B', value: 3500, change: 0.2, icon: Layers },
];

function polarToCartesian(cx:number, cy:number, r:number, angle:number) {
  const rad = (angle - 90) * Math.PI / 180.0;
  return { x: cx + (r * Math.cos(rad)), y: cy + (r * Math.sin(rad)) };
}

function describeArc(cx:number, cy:number, r:number, startAngle:number, endAngle:number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  const d = [
    `M ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    `L ${cx} ${cy}`,
    'Z'
  ].join(' ');
  return d;
}

export function PortfolioOverview() {
  const { user } = useAuth();
  const demo = user?.plan === 'Free';
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [lockedIdx, setLockedIdx] = useState<number | null>(null);

  const total = useMemo(() => SECTORS.reduce((s, v) => s + v.value, 0), []);
  const segments = useMemo(() => {
    const acc: any[] = [];
    let start = 0;
    SECTORS.forEach((s) => {
      const percent = (s.value / total) * 100;
      acc.push({ ...s, start, end: start + percent });
      start += percent;
    });
    return acc;
  }, [total]);

  const activeIdx = lockedIdx ?? hoverIdx;
  const activeSector = activeIdx !== null ? segments[activeIdx] : null;

  // Chart & performance state
  const [selectedPeriod, setSelectedPeriod] = useState('1M');
  const [hideDemo, setHideDemo] = useState(false);
  const [hideActual, setHideActual] = useState(false);
  const [showBenchmark, setShowBenchmark] = useState(false);
  const [hoverX, setHoverX] = useState<number | null>(null);
  const [graphHoverIdx, setGraphHoverIdx] = useState<number | null>(null);

  const chartWidth = 900;
  const chartHeight = 420;
  const paddingLeft = 48;
  const paddingRight = 24;
  const paddingTop = 24;
  const paddingBottom = 48;

  function pointsCountForPeriod(p:string) {
    switch(p) {
      case '1D': return 76;
      case '1W': return 42;
      case '1M': return 30;
      case '3M': return 30;
      case '6M': return 26;
      case '1Y': return 52;
      default: return 60;
    }
  }

  const pointCount = pointsCountForPeriod(selectedPeriod);

  const generateSeries = (count:number, base:number, amp:number, skew:number) => {
    const arr:number[] = [];
    for (let i=0;i<count;i++) {
      const t = i / Math.max(1,count-1);
      const seasonal = Math.sin(t * Math.PI * 2 * (1+skew)) * amp * (0.6 + 0.4 * Math.cos(t * Math.PI));
      const trend = base * (1 + (t - 0.5) * 0.2);
      const noise = Math.cos(t * 3.14 * (1+skew)) * (amp * 0.08);
      arr.push(Math.round(trend + seasonal + noise));
    }
    return arr;
  };

  const demoData = useMemo(() => generateSeries(pointCount, 238500, 4200, 0.6), [pointCount]);
  const actualData = useMemo(() => generateSeries(pointCount, 245680, 3800, 0.55), [pointCount]);

  const maxVal = Math.max(...demoData, ...actualData) * 1.02;
  const minVal = Math.min(...demoData, ...actualData) * 0.98;

  const xStep = (chartWidth - paddingLeft - paddingRight) / Math.max(1, pointCount-1);
  const yScale = (chartHeight - paddingTop - paddingBottom) / (maxVal - minVal || 1);

  const toX = (i:number) => paddingLeft + i * xStep;
  const toY = (v:number) => paddingTop + (maxVal - v) * yScale;

  const buildPath = (data:number[]) => {
    if (data.length === 0) return '';
    return data.map((v,i) => `${i===0? 'M':'L'} ${toX(i)} ${toY(v)}`).join(' ');
  };

  const buildAreaPath = (data:number[]) => {
    if (data.length === 0) return '';
    const top = data.map((v,i) => `${i===0? 'M':'L'} ${toX(i)} ${toY(v)}`).join(' ');
    const lastX = toX(data.length-1);
    const baselineY = chartHeight - paddingBottom;
    return `${top} L ${lastX} ${baselineY} L ${paddingLeft} ${baselineY} Z`;
  };

  const demoPath = buildPath(demoData);
  const actualPath = buildPath(actualData);
  const demoAreaPath = buildAreaPath(demoData);
  const actualAreaPath = buildAreaPath(actualData);

  const yTicks = Array.from({length:5}).map((_,i) => paddingTop + i * ((chartHeight - paddingTop - paddingBottom) / 4));

  const performanceDelta = actualData[actualData.length-1] - demoData[demoData.length-1];
  const performanceDeltaText = `${performanceDelta >=0 ? '+' : '-'}₹${Math.abs(performanceDelta).toLocaleString('en-IN')}`;
  const performancePercentText = `${((performanceDelta / Math.max(1,demoData[demoData.length-1]))*100).toFixed(1)}%`;

  const handleChartMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const svgWidth = rect.width;
    const normalizedX = (clientX / svgWidth) * chartWidth;

    setHoverX(normalizedX);

    if (normalizedX >= paddingLeft && normalizedX <= chartWidth - paddingRight) {
      const relativeX = normalizedX - paddingLeft;
      const segmentWidth = (chartWidth - paddingLeft - paddingRight) / Math.max(1, pointCount - 1);
      const idx = Math.round(relativeX / segmentWidth);
      const clampedIdx = Math.max(0, Math.min(idx, pointCount - 1));
      setGraphHoverIdx(clampedIdx);
    } else {
      setGraphHoverIdx(null);
    }
  };

  const handleChartMouseLeave = () => {
    setHoverX(null);
    setGraphHoverIdx(null);
  };

  const exportCsv = () => {
    const rows = [['timestamp','demo','actual']];
    for (let i=0;i<Math.max(demoData.length, actualData.length); i++) {
      rows.push([i.toString(), demoData[i]?.toString() ?? '', actualData[i]?.toString() ?? '']);
    }
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio_${selectedPeriod}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const theme = 'dark';

  return (
    <section className="max-w-7xl mx-auto px-6 py-8 mb-16" style={{ maxWidth: 1400 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white" style={{ letterSpacing: '-0.3px' }}>Your Investment Portfolio</h3>
          <div className="text-sm text-[#8b8b8b] mt-1">Real-time performance tracking with AI-powered insights</div>
        </div>
        {demo && (
          <div className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: 'rgba(255,215,0,0.08)', border: '1px solid rgba(255,215,0,0.25)', color: '#FFD700' }}>
            📊 Demo Portfolio
          </div>
        )}
      </div>

      <div className="flex flex-col gap-8">
        {/* Asset Allocation Card */}
        <div className="rounded-2xl p-6 bg-[#1a1f2e]/50 border border-[#6fff9b]/10 shadow-lg backdrop-blur-lg" style={{ minHeight: 420 }}>
          <div className="flex flex-col lg:flex-row h-full">
            <div className="lg:w-5/12 w-full pr-0 lg:pr-8 lg:border-r lg:border-[#6fff9b]/10 pb-4 lg:pb-0">
              <div className="flex items-center mb-4">
                <PieChart className="w-5 h-5 text-[#6fff9b] mr-3" />
                <div className="text-lg font-semibold text-white">Asset Allocation</div>
              </div>

              <div className="flex items-center justify-center">
                <svg width="320" height="320" viewBox="0 0 320 320">
                  <defs>
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <g transform="translate(160,160)">
                    {segments.map((seg, i) => {
                      const startAngle = (seg.start / 100) * 360;
                      const endAngle = (seg.end / 100) * 360;
                      const d = describeArc(0,0,140,startAngle,endAngle);
                      const isActive = activeIdx === i;
                      return (
                        <path key={seg.key} d={d} fill={seg.color} style={{ transition: 'all 220ms ease', transformOrigin: '160px 160px', opacity: activeIdx === null ? 1 : (isActive ? 1 : 0.5), filter: isActive ? 'url(#glow)' : undefined }} onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)} onClick={() => setLockedIdx(lockedIdx === i ? null : i)} />
                      );
                    })}

                    {/* Donut hole overlay */}
                    <circle cx="0" cy="0" r="68" fill="#0d1117" />
                    <g className="text-center" transform="translate(-40,-10)">
                      <div />
                    </g>
                  </g>
                </svg>
              </div>

              <div className="text-center mt-4">
                {!activeSector ? (
                  <div>
                    <Briefcase className="mx-auto w-7 h-7 text-[#6fff9b]" />
                    <div className="text-2xl font-bold text-white mt-2">₹{total.toLocaleString('en-IN')}</div>
                    <div className="text-sm text-[#9ca3af]">Total Portfolio</div>
                    <div className="text-sm text-[#10B981] mt-2">+₹12,450 (+5.3%)</div>
                  </div>
                ) : (
                  <div>
                    {activeSector && React.createElement(activeSector.icon, { className: 'mx-auto w-7 h-7', style: { color: activeSector.color } })}
                    <div className="text-2xl font-bold text-white mt-2">{activeSector.key}</div>
                    <div className="text-sm text-[#9ca3af]">{Math.round(((activeSector.end - activeSector.start)))}%</div>
                    <div className={`text-sm mt-2 ${activeSector.change >=0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>{activeSector.change >=0 ? '▲' : '▼'} ₹{activeSector.value.toLocaleString('en-IN')} ({activeSector.change}%)</div>
                  </div>
                )}
              </div>
            </div>

            {/* Sector breakdown list */}
            <div className="lg:w-7/12 w-full pl-0 lg:pl-8">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-lg font-semibold text-white">Sector Breakdown</div>
                  <div className="text-xs text-[#6b7280]">{SECTORS.length} sectors • 24 holdings</div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-sm px-3 py-1 rounded-full border border-[#6fff9b]/20 text-[#6b7280]">All</button>
                  <button className="text-sm px-3 py-1 rounded-full border border-[#6fff9b]/20 text-[#6b7280]">Gainers</button>
                  <button className="text-sm px-3 py-1 rounded-full border border-[#6fff9b]/20 text-[#6b7280]">Losers</button>
                  <button className="text-sm px-3 py-1 rounded-full border border-[#6fff9b]/20 text-[#6b7280]">Top 5</button>
                </div>
              </div>

              <div className="max-h-[320px] overflow-auto pr-2">
                <div className="space-y-2">
                  {SECTORS.map((s, i) => (
                    <div key={s.key} onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)} onClick={() => setLockedIdx(lockedIdx === i ? null : i)} className="flex items-center justify-between p-3 rounded-md hover:bg-[#1a1f2e]/40 transition-all cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div style={{ width: 12, height:12, background: s.color, borderRadius: 3, boxShadow: `0 0 8px ${s.color}33` }} />
                        <div>
                          <div className="text-sm font-semibold text-white">{s.key}</div>
                          <div className="text-xs text-[#6b7280]">{Math.round((s.value/total)*100)}% • {Math.round(s.value).toLocaleString('en-IN')} • {i+1} holdings</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className={`text-sm font-semibold ${s.change>=0? 'text-[#10B981]':'text-[#EF4444]'}`}>{s.change>=0? '▲':'▼'} {s.change}%</div>
                        <div className="flex items-center gap-2 text-[#6b7280] opacity-80">
                          <Eye className="w-4 h-4" />
                          <BarChart3 className="w-4 h-4" />
                          <Bell className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Portfolio Performance Card */}
        <div className="rounded-2xl bg-[#1a1f2e]/50 border border-[#6fff9b]/10 shadow-lg backdrop-blur-lg" style={{ minHeight: 520 }}>
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-9 p-6 lg:p-9">
            {/* LEFT: Graph Section (68%) */}
            <div className="w-full lg:w-[68%] pr-0 lg:pr-9 lg:border-r lg:border-[#6fff9b]/10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-[#6fff9b] animate-pulse" />
                    <div className="text-[20px] font-semibold text-white">Portfolio Performance</div>
                  </div>
                  <div className="text-sm text-[#9ca3af] mt-1">Track your growth over time</div>
                </div>

                <div role="tablist" className="inline-flex items-center bg-[#0d1117]/90 border border-[#6fff9b]/20 rounded-xl p-2 shadow-sm">
                  {['1D','1W','1M','3M','6M','1Y','ALL'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedPeriod(t)}
                      role="tab"
                      aria-selected={selectedPeriod === t}
                      className={`w-12 h-9 flex items-center justify-center text-[13px] font-medium rounded-md mx-1 transition-all ${selectedPeriod === t ? 'font-bold shadow-[0_6px_24px_rgba(111,255,155,0.35)]' : 'text-[#6b7280]'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 relative">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="w-full rounded-md cursor-crosshair"
                  preserveAspectRatio="none"
                  onMouseMove={handleChartMouseMove}
                  onMouseLeave={handleChartMouseLeave}
                  style={{ background: theme === 'dark' ? '#0d1117' : '#f8fafc', borderRadius: 12 }}>
                  <defs>
                    <linearGradient id="demoGrad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#FFD700" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#FFD700" stopOpacity="0.02" />
                    </linearGradient>
                    <linearGradient id="actualGrad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#6fff9b" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#6fff9b" stopOpacity="0.02" />
                    </linearGradient>
                    <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="6" result="b" />
                      <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                  </defs>

                  {/* Grid lines */}
                  {yTicks.map((y, i) => (
                    <line key={i} x1={paddingLeft} x2={chartWidth - paddingRight} y1={y} y2={y} stroke="#6fff9b" strokeOpacity={0.06} strokeWidth={1} />
                  ))}

                  {/* Demo area fill */}
                  <path d={demoAreaPath} fill="url(#demoGrad)" opacity={0.9} />
                  {/* Actual area fill */}
                  <path d={actualAreaPath} fill="url(#actualGrad)" opacity={0.9} />

                  {/* Demo line */}
                  {!hideDemo && <path d={demoPath} fill="none" stroke="#FFD700" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'url(#softGlow)' }} />}
                  {/* Actual line */}
                  {!hideActual && <path d={actualPath} fill="none" stroke="#6fff9b" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'url(#softGlow)' }} />}

                  {/* Vertical hover line */}
                  {hoverX !== null && (
                    <line x1={hoverX} x2={hoverX} y1={paddingTop} y2={chartHeight - paddingBottom} stroke="#ffffff" strokeOpacity={0.4} strokeWidth={2} strokeDasharray="4 4" />
                  )}

                  {/* Hover data points */}
                  {graphHoverIdx !== null && (
                    <>
                      {!hideDemo && <circle cx={toX(graphHoverIdx)} cy={toY(demoData[graphHoverIdx])} r="6" fill="#FFD700" />}
                      {!hideActual && <circle cx={toX(graphHoverIdx)} cy={toY(actualData[graphHoverIdx])} r="6" fill="#6fff9b" />}
                    </>
                  )}
                </svg>

                {/* Hover Tooltip */}
                {graphHoverIdx !== null && (
                  <div className="absolute top-4 right-4 pointer-events-none">
                    <div className="bg-[#0d1117]/95 border border-[#6fff9b]/30 rounded-lg px-4 py-3 shadow-xl backdrop-blur-md flex items-center gap-6">
                      {!hideDemo && (
                        <div className="flex flex-col">
                          <div className="text-xs text-[#6b7280]">Demo</div>
                          <div className="text-sm font-semibold text-[#FFD700]">
                            ₹{demoData[graphHoverIdx]?.toLocaleString('en-IN')}
                          </div>
                        </div>
                      )}
                      {!hideActual && (
                        <div className="flex flex-col">
                          <div className="text-xs text-[#6b7280]">Actual</div>
                          <div className="text-sm font-semibold text-[#6fff9b]">
                            ₹{actualData[graphHoverIdx]?.toLocaleString('en-IN')}
                          </div>
                        </div>
                      )}
                      {!hideDemo && !hideActual && (
                        <>
                          <div className="w-px h-12 bg-[#6fff9b]/20" />
                          <div className="flex flex-col">
                            <div className="text-xs text-[#6b7280]">Difference</div>
                            <div className={`text-sm font-semibold ${(actualData[graphHoverIdx] - demoData[graphHoverIdx]) >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                              {(actualData[graphHoverIdx] - demoData[graphHoverIdx]) >= 0 ? '+' : ''}₹{(actualData[graphHoverIdx] - demoData[graphHoverIdx])?.toLocaleString('en-IN')}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Legend */}
                <div className="flex items-center justify-center gap-8 mt-4">
                  <button onClick={() => setHideDemo(!hideDemo)} className={`flex items-center gap-2 ${hideDemo ? 'opacity-40' : ''}`}>
                    <span className="w-6 h-2 rounded-md" style={{ background: '#FFD700' }} />
                    <span className="text-sm text-white">Demo Portfolio</span>
                  </button>
                  <button onClick={() => setHideActual(!hideActual)} className={`flex items-center gap-2 ${hideActual ? 'opacity-40' : ''}`}>
                    <span className="w-6 h-2 rounded-md" style={{ background: '#6fff9b' }} />
                    <span className="text-sm text-white">Actual Portfolio</span>
                  </button>
                  <button onClick={() => setShowBenchmark(!showBenchmark)} className={`flex items-center gap-2 ${!showBenchmark ? 'opacity-40' : ''}`}>
                    <span className="w-6 h-2 rounded-md" style={{ borderTop: '2px dashed #9ca3af' }} />
                    <span className="text-sm text-[#9ca3af]">NIFTY 50</span>
                  </button>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col gap-3">
                  <button className="w-full h-10 rounded-md bg-[#6fff9b]/20 border border-[#6fff9b]/40 text-[#6fff9b] flex items-center justify-center gap-2 font-medium">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 10l5-5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>View Full Report
                  </button>
                  <button onClick={exportCsv} className="w-full h-10 rounded-md border border-[#6b7280]/40 text-[#e5e7eb] flex items-center justify-center gap-2 font-medium hover:bg-[#1a1f2e]/40 transition-colors">
                    <Download className="w-4 h-4" />Export as CV
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT: Stats & Tracking Panel (32%) */}
            <div className="w-full lg:w-[32%] flex flex-col gap-6 lg:pl-6">
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-[#6fff9b] mr-3" />
                <div className="text-[18px] font-semibold text-white">Performance Metrics</div>
              </div>

              <div className="bg-[#0d1117]/60 border border-[#6fff9b]/15 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-[#6b7280]">Demo Portfolio</div>
                  <div className="text-lg font-bold text-[#FFD700]">₹2,42,000</div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="text-xs text-[#6b7280]">Actual Portfolio</div>
                  <div className="text-lg font-bold text-[#6fff9b]">₹2,48,000</div>
                </div>

                <div className="mt-4 h-px bg-[#6fff9b] bg-opacity-10" />

                <div className={`mt-3 p-3 rounded-md ${performanceDelta >= 0 ? 'bg-[#10B981]/12 border border-[#10B981]/30 text-[#10B981]' : 'bg-[#EF4444]/12 border border-[#EF4444]/30 text-[#EF4444]'}`}>
                  <div className="text-[11px] uppercase tracking-wider text-[#6b7280]">Performance Difference</div>
                  <div className="text-2xl font-bold mt-2">{performanceDeltaText}</div>
                  <div className="text-sm mt-1">{performancePercentText}</div>
                  <div className="inline-block mt-3 px-3 py-1 rounded-full text-xs bg-opacity-20" style={{ background: performanceDelta >= 0 ? '#10B981' : '#EF4444', color: '#fff' }}>{performanceDelta >= 0 ? '🏆 Outperforming' : '⚠️ Underperforming'}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-md bg-[#1a1f2e]/40 border border-[#6fff9b]/10">
                  <div className="flex items-center gap-2"><TrendingUp className="w-6 h-6 text-[#10B981]" /><div className="text-xs text-[#6b7280] uppercase">Total Gain</div></div>
                  <div className="text-[22px] font-bold mt-3 text-[#10B981]">+₹30,680</div>
                  <div className="text-[10px] text-[#6b7280] mt-2">Since inception</div>
                </div>
                <div className="p-4 rounded-md bg-[#1a1f2e]/40 border border-[#6fff9b]/10">
                  <div className="flex items-center gap-2"><ArrowUpDown className="w-6 h-6 text-[#6fff9b]" /><div className="text-xs text-[#6b7280] uppercase">Return %</div></div>
                  <div className="text-[22px] font-bold mt-3 text-[#10B981]">+14.2%</div>
                  <div className="text-[10px] text-[#FFD700] mt-2">Demo: +8.6%</div>
                </div>
                <div className="p-4 rounded-md bg-[#1a1f2e]/40 border border-[#6fff9b]/10">
                  <div className="flex items-center gap-2"><svg className="w-6 h-6 text-[#F59E0B]" viewBox="0 0 24 24" fill="none"><path d="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 3 2-7L2 9h7z" fill="#F59E0B"/></svg><div className="text-xs text-[#6b7280] uppercase">Best Day</div></div>
                  <div className="text-[20px] font-bold mt-3 text-[#10B981]">+₹8,450</div>
                  <div className="text-[10px] text-[#6b7280] mt-2">Jan 12, 2026</div>
                </div>
                <div className="p-4 rounded-md bg-[#1a1f2e]/40 border border-[#6fff9b]/10">
                  <div className="flex items-center gap-2"><svg className="w-6 h-6 text-[#F59E0B]" viewBox="0 0 24 24" fill="none"><path d="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 3 2-7L2 9h7z" fill="#F59E0B"/></svg><div className="text-xs text-[#6b7280] uppercase">Volatility</div></div>
                  <div className="text-[18px] font-bold mt-3 text-[#F59E0B]">Medium</div>
                  <div className="text-[12px] text-[#6b7280] mt-2">6.2/10</div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
