import { useState } from "react";
import { LineChart, TrendingUp, Calendar, Clock } from "lucide-react";

interface PerformanceData {
  label: string;
  demoValue: number;
  actualValue: number;
}

import * as React from "react";

interface PerformanceGraphProps {
  data: PerformanceData[];
  selectedPeriod: string;
  onPeriodChange: (period: string) => void;
}

export function PerformanceGraph({ data, selectedPeriod, onPeriodChange }: PerformanceGraphProps) {
  // Ripple effect helper
  const createRipple = (el: HTMLElement, ev: React.MouseEvent) => {
    const rect = el.getBoundingClientRect();
    const circle = document.createElement("span");
    const size = Math.max(rect.width, rect.height) * 1.2;
    const x = ev.clientX - rect.left - size / 2;
    const y = ev.clientY - rect.top - size / 2;
    circle.style.position = "absolute";
    circle.style.left = `${x}px`;
    circle.style.top = `${y}px`;
    circle.style.width = `${size}px`;
    circle.style.height = `${size}px`;
    circle.style.borderRadius = "50%";
    circle.style.background = "rgba(111,255,155,0.12)";
    circle.style.transform = "scale(0)";
    circle.style.pointerEvents = "none";
    circle.style.transition = "transform 400ms cubic-bezier(.2,.9,.2,1), opacity 400ms";
    el.appendChild(circle);
    requestAnimationFrame(() => {
      circle.style.transform = "scale(1)";
      circle.style.opacity = "0";
    });
    setTimeout(() => {
      try { el.removeChild(circle); } catch(e) {}
    }, 450);
  };

  // Small click sound using WebAudio API
  const playClickSound = () => {
    try {
      const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 880;
      g.gain.value = 0.02; // low volume
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      setTimeout(() => {
        o.stop();
        try { ctx.close(); } catch (e) {}
      }, 90);
    } catch (e) {
      // ignore audio errors
    }
  };
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // mark loaded after mount (for entry animations)
  React.useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  const periods = ["1D", "1W", "1M", "3M", "6M", "1Y", "ALL"];
  const maxValue = Math.max(...data.map((d) => Math.max(d.demoValue, d.actualValue)));
  const minValue = Math.min(...data.map((d) => Math.min(d.demoValue, d.actualValue)));
  const range = maxValue - minValue;
  const padding = range * 0.1;

  const height = 650; // increased per spec for desktop
  const width = 100;
  const chartPadding = 60;

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * (width - 2 * chartPadding / 100) + chartPadding / 100;
    const demoY = ((d.demoValue - minValue + padding) / (range + padding * 2)) * (height - 2 * chartPadding / 100);
    const actualY =
      ((d.actualValue - minValue + padding) / (range + padding * 2)) * (height - 2 * chartPadding / 100);

    return { x, demoY, actualY, ...d };
  });

  // Create SVG paths
  const demoPath = `M ${points
    .map((p) => `${p.x * 4.8},${height - p.demoY * 1.2}`)
    .join(" L ")}`;

  const actualPath = `M ${points
    .map((p) => `${p.x * 4.8},${height - p.actualY * 1.2}`)
    .join(" L ")}`;

  const hoveredData = hoveredIndex !== null ? points[hoveredIndex] : null;
  const demoValue = hoveredData?.demoValue || data[data.length - 1]?.demoValue;
  const actualValue = hoveredData?.actualValue || data[data.length - 1]?.actualValue;
  const difference = actualValue - demoValue;

  return (
    <div className="space-y-6">
      {/* Header with Period Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-5 h-5 text-accent-green animate-pulse-slow" style={{ color: '#6fff9b' }} />
          <h3 className="text-xl font-semibold text-foreground mb-0" style={{ letterSpacing: '-0.3px' }}>Portfolio Performance <span className="text-sm ml-2 text-yellow-400 font-medium">• Demo Mode</span></h3>
        </div>
        <div className="text-sm text-muted-foreground">{isLoaded ? '' : 'Loading...'}</div>
      </div>

      {/* Chart Container */}
      <div className="relative rounded-[20px]" style={{ height: 680, padding: 36, background: 'radial-gradient(circle at 50% 40%, rgba(26,31,46,0.4), rgba(13,17,23,0.7))', backdropFilter: 'blur(20px)', border: '1px solid rgba(111,255,155,0.12)', boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 0 40px rgba(111,255,155,0.08)' }}>
        {/* Time Period Selector - absolute top-right of graph container */}
        <div
          role="tablist"
          aria-label="Timeframe selector"
          className="absolute"
          style={{ top: 16, right: 16, background: 'rgba(13,17,23,0.9)', border: '1px solid rgba(111,255,155,0.2)', borderRadius: 14, padding: 5, display: 'inline-flex', gap: 6, boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3), 0 4px 16px rgba(111,255,155,0.1)', zIndex: 40, backdropFilter: 'blur(10px)', margin: '575px 30px 0 0' }}
          onKeyDown={(e: React.KeyboardEvent) => {
            const idx = periods.indexOf(selectedPeriod);
            if (e.key === 'ArrowRight') {
              const next = periods[(idx + 1) % periods.length];
              onPeriodChange(next);
            } else if (e.key === 'ArrowLeft') {
              const prev = periods[(idx - 1 + periods.length) % periods.length];
              onPeriodChange(prev);
            }
          }}
        >
          {periods.map((period) => (
            <button
              key={period}
              onClick={(ev) => {
                // ripple + tiny sound + click animation
                const btn = ev.currentTarget as HTMLButtonElement;
                btn.style.position = btn.style.position || 'relative';
                createRipple(btn, ev);
                playClickSound();
                btn.animate([
                  { transform: 'scale(1)', opacity: 1 },
                  { transform: 'scale(0.97)', opacity: 0.98 },
                  { transform: 'scale(1.02)', opacity: 1 },
                  { transform: 'scale(1)', opacity: 1 },
                ], { duration: 300, easing: 'cubic-bezier(.2,.9,.2,1)' });
                onPeriodChange(period);
              }}
              aria-pressed={selectedPeriod === period}
              role="tab"
              tabIndex={0}
              style={{ width: 48, height: 38, fontSize: 13, fontWeight: 500, borderRadius: 10, transition: 'all 250ms cubic-bezier(0.4,0,0.2,1)' }}
              className={selectedPeriod === period ? 'flex items-center justify-center bg-gradient-to-r from-accent-green to-[#4ade80] text-[#0f1419] font-bold shadow-2xl' : 'flex flex-col items-center justify-center text-[#6b7280] hover:text-[#e5e7eb] hover:translate-y-[-3px] hover:shadow-lg'}
            >
              <div className="text-xs mb-1" style={{ color: selectedPeriod === period ? (selectedPeriod === period ? '#0f1419' : '#6fff9b') : '#6b7280' }}>
                {period === '1D' ? <Clock className="w-3 h-3" /> : <Calendar className="w-3 h-3" />}
              </div>
              <div>{period}</div>
            </button>
          ))}
        </div>

        {/* Value / Info Panel */}
        <div style={{ position: 'absolute', top: 16, right: 120, width: 220, background: 'rgba(13,17,23,0.9)', backdropFilter: 'blur(15px)', border: '1px solid rgba(111,255,155,0.15)', borderRadius: 16, padding: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.5)', zIndex: 35, margin: '240px -70px 0 0' }}>
          <div className="mb-3">
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-wider text-yellow-400">Demo Portfolio</div>
              <div style={{ width: 8, height: 8, background: '#FFD700', borderRadius: 2 }} />
            </div>
            <div className="mt-2 text-2xl font-bold text-yellow-400">₹{demoValue.toLocaleString()}</div>
            <div className="text-sm text-green-400">+₹18,500 (+8.3%)</div>
          </div>
          <hr className="my-3" style={{ borderColor: 'rgba(111,255,155,0.1)' }} />
          <div className="mb-3">
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-wider text-accent-green">Actual Portfolio</div>
              <div style={{ width: 8, height: 8, background: '#6fff9b', borderRadius: 2 }} />
            </div>
            <div className="mt-2 text-2xl font-bold text-accent-green">₹{actualValue.toLocaleString()}</div>
            <div className="text-sm text-green-400">+₹24,450 (+10.9%)</div>
          </div>
          <hr className="my-3" style={{ borderColor: 'rgba(111,255,155,0.1)' }} />
          <div>
            <div className="text-xs uppercase text-muted-foreground">Outperforming</div>
            <div className="mt-2 text-xl font-bold text-green-400">+₹{Math.abs(difference).toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Beating demo by {((difference / demoValue) * 100).toFixed(1)}%</div>
          </div>
        </div>

        {/* SVG Chart */}
        <svg
          viewBox={`0 0 ${width * 5} ${height}`}
          className="w-full h-full"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * (width * 5);
            const index = Math.round((x / (width * 5)) * (points.length - 1));
            if (index >= 0 && index < points.length) {
              setHoveredIndex(index);
              setTooltipPos({ x: x / (width * 5) * rect.width + rect.left, y: e.clientY });
            }
          }}
          onMouseLeave={() => { setHoveredIndex(null); setTooltipPos(null); }}
        >
          <defs>
            <linearGradient id="demoGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,215,0,0.25)" />
              <stop offset="50%" stopColor="rgba(255,215,0,0.12)" />
              <stop offset="100%" stopColor="rgba(255,215,0,0.02)" />
            </linearGradient>
            <linearGradient id="actualGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(111,255,155,0.25)" />
              <stop offset="50%" stopColor="rgba(111,255,155,0.12)" />
              <stop offset="100%" stopColor="rgba(111,255,155,0.02)" />
            </linearGradient>

            <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="greenGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Canvas background grid */}
          <rect x="0" y="0" width="100%" height="100%" fill="#0d1117" />
          {/* Using pattern via rect background via CSS not SVG; grid handled by container style */}

          {/* Grid Lines (horizontal) */}
          {[...Array(6)].map((_, i) => (
            <line
              key={`hgrid-${i}`}
              x1="0"
              y1={(height / 5) * i}
              x2={width * 5}
              y2={(height / 5) * i}
              stroke="rgba(111,255,155,0.06)"
              strokeWidth={1}
            />
          ))}

          {/* Vertical grid lines - simple, based on data points */}
          {points.map((p, i) => (
            <line key={`vgrid-${i}`} x1={p.x * 4.8} y1={0} x2={p.x * 4.8} y2={height} stroke="rgba(111,255,155,0.04)" strokeWidth={1} />
          ))}

          {/* Demo Area Fill */}
          <path d={`${demoPath} L ${width * 5},${height} L 0,${height} Z`} fill="url(#demoGradient)" opacity={1} />

          {/* Actual Area Fill */}
          <path d={`${actualPath} L ${width * 5},${height} L 0,${height} Z`} fill="url(#actualGradient)" opacity={1} />

          {/* Demo Portfolio Line with glow */}
          <path d={demoPath} stroke="#FFD700" strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#goldGlow)" />

          {/* Actual Portfolio Line with glow */}
          <path d={actualPath} stroke="#6fff9b" strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#greenGlow)" />

          {/* Hover Indicator and points */}
          {hoveredIndex !== null && points[hoveredIndex] && (
            <>
              <line
                x1={points[hoveredIndex].x * 4.8}
                y1={0}
                x2={points[hoveredIndex].x * 4.8}
                y2={height}
                stroke="rgba(255,255,255,0.4)"
                strokeWidth={2}
                strokeDasharray="4 4"
              />
              <circle cx={points[hoveredIndex].x * 4.8} cy={height - points[hoveredIndex].demoY * 1.2} r={5} fill="#FFD700" stroke="#fff" strokeWidth={2} filter="url(#goldGlow)" />
              <circle cx={points[hoveredIndex].x * 4.8} cy={height - points[hoveredIndex].actualY * 1.2} r={5} fill="#6fff9b" stroke="#fff" strokeWidth={2} filter="url(#greenGlow)" />
            </>
          )}
        </svg>

        {/* Tooltip */}
        {hoveredIndex !== null && tooltipPos && (
          <div style={{ position: 'fixed', left: tooltipPos.x + 16, top: tooltipPos.y - 120, width: 280, background: 'rgba(13,17,23,0.96)', backdropFilter: 'blur(20px)', borderRadius: 14, padding: 18, zIndex: 60, boxShadow: '0 12px 40px rgba(0,0,0,0.7)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-accent-green" />
              <div className="text-sm font-semibold">{points[hoveredIndex].label}</div>
            </div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div style={{ width:10, height:10, borderRadius:10, background:'#FFD700' }} />
                <div className="text-sm text-yellow-400">Demo</div>
              </div>
              <div className="text-sm font-semibold text-yellow-400">₹{points[hoveredIndex].demoValue.toLocaleString()}</div>
            </div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div style={{ width:10, height:10, borderRadius:10, background:'#6fff9b' }} />
                <div className="text-sm text-accent-green">Actual</div>
              </div>
              <div className="text-sm font-semibold text-accent-green">₹{points[hoveredIndex].actualValue.toLocaleString()}</div>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="flex items-center justify-center gap-8 mt-6 pt-6 border-t border-accent-green/10">
          <div className="flex items-center gap-2">
            <div className="w-6 h-1 rounded-full bg-yellow-500" />
            <span className="text-sm text-foreground font-medium">Demo Portfolio</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-1 rounded-full bg-accent-green" />
            <span className="text-sm text-foreground font-medium">Actual Portfolio</span>
          </div>
        </div>
      </div>
    </div>
  );
}
