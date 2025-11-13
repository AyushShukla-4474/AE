import { useState, useEffect } from "react";

export interface SectorData {
  name: string;
  percentage: number;
  value: number;
  color: string;
  lightColor: string;
}

interface PortfolioChartProps {
  sectors: SectorData[];
  totalValue: number;
  hoveredSector: string | null;
  onSectorHover: (sector: string | null) => void;
}

export function PortfolioChart({ sectors, totalValue, hoveredSector, onSectorHover }: PortfolioChartProps) {
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    let startTime = Date.now();
    let animationFrame: number;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / 2000, 1);
      setAnimationProgress(progress);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const size = 360;
  const radius = size / 2;
  const strokeWidth = 32;
  const innerRadius = radius - strokeWidth;

  let currentAngle = -90;
  const segments = sectors.map((sector) => {
    const angle = (sector.percentage / 100) * 360;
    const animatedAngle = angle * animationProgress;
    const startAngle = currentAngle * (Math.PI / 180);
    const endAngle = (currentAngle + animatedAngle) * (Math.PI / 180);

    const x1 = radius + innerRadius * Math.cos(startAngle);
    const y1 = radius + innerRadius * Math.sin(startAngle);
    const x2 = radius + radius * Math.cos(startAngle);
    const y2 = radius + radius * Math.sin(startAngle);
    const x3 = radius + innerRadius * Math.cos(endAngle);
    const y3 = radius + innerRadius * Math.sin(endAngle);
    const x4 = radius + radius * Math.cos(endAngle);
    const y4 = radius + radius * Math.sin(endAngle);

    const largeArc = animatedAngle > 180 ? 1 : 0;

    const pathData = [
      `M ${x2} ${y2}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x4} ${y4}`,
      `L ${x3} ${y3}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x1} ${y1}`,
      "Z",
    ].join(" ");

    const segment = {
      name: sector.name,
      percentage: sector.percentage,
      color: sector.color,
      lightColor: sector.lightColor,
      path: pathData,
      isHovered: hoveredSector === sector.name,
    };

    currentAngle += angle;
    return segment;
  });

  return (
    <div className="flex items-center justify-center py-8">
      <div className="relative" style={{ width: `${size}px`, height: `${size}px` }}>
        {/* SVG Donut Chart */}
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-full drop-shadow-lg"
          style={{ filter: "drop-shadow(0 0 20px rgba(111, 255, 155, 0.2))" }}
        >
          <defs>
            <style>{`
              .chart-segment {
                transition: opacity 0.3s ease, filter 0.3s ease;
              }
              .chart-segment:hover {
                filter: drop-shadow(0 0 8px currentColor);
              }
            `}</style>
          </defs>
          {segments.map((segment, idx) => (
            <g key={idx}>
              <path
                d={segment.path}
                fill={segment.isHovered ? segment.lightColor : segment.color}
                className="chart-segment cursor-pointer"
                style={{
                  opacity: !hoveredSector || segment.isHovered ? 1 : 0.6,
                  transition: "opacity 0.3s ease, fill 0.3s ease",
                }}
                onMouseEnter={() => onSectorHover(segment.name)}
                onMouseLeave={() => onSectorHover(null)}
              />
            </g>
          ))}
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            {hoveredSector ? (
              <>
                <p className="text-lg font-bold text-foreground">{hoveredSector}</p>
                <p className="text-2xl font-bold text-accent-green">
                  {sectors.find((s) => s.name === hoveredSector)?.percentage}%
                </p>
                <p className="text-sm text-muted-foreground">
                  ₹{sectors.find((s) => s.name === hoveredSector)?.value.toLocaleString()}
                </p>
              </>
            ) : (
              <>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-3xl font-bold text-foreground">₹{totalValue.toLocaleString()}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
