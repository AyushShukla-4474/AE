import { SectorData } from "./PortfolioChart";

interface PortfolioLegendProps {
  sectors: SectorData[];
  hoveredSector: string | null;
  visibleSectors: Set<string>;
  onSectorHover: (sector: string | null) => void;
  onSectorToggle: (sector: string) => void;
}

export function PortfolioLegend({
  sectors,
  hoveredSector,
  visibleSectors,
  onSectorHover,
  onSectorToggle,
}: PortfolioLegendProps) {
  return (
    <div className="grid grid-cols-2 gap-4 mt-8">
      {sectors.map((sector) => {
        const isVisible = visibleSectors.has(sector.name);
        const isHovered = hoveredSector === sector.name;

        return (
          <div
            key={sector.name}
            onClick={() => onSectorToggle(sector.name)}
            onMouseEnter={() => onSectorHover(sector.name)}
            onMouseLeave={() => onSectorHover(null)}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 ${
              isHovered ? "bg-[#1a1f2e] shadow-lg" : "hover:bg-[#1a1f2e]/50"
            }`}
            style={{
              opacity: isVisible ? 1 : 0.5,
            }}
          >
            {/* Color Indicator */}
            <div
              className="w-4 h-4 rounded-full flex-shrink-0 transition-transform duration-200"
              style={{
                backgroundColor: sector.color,
                boxShadow: isHovered ? `0 0 8px ${sector.color}` : "none",
                transform: isHovered ? "scale(1.2)" : "scale(1)",
              }}
            />

            {/* Label and Value */}
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm font-medium transition-all duration-200 ${
                  isVisible ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {sector.name}
              </p>
            </div>

            {/* Percentage */}
            <p
              className="text-sm font-bold flex-shrink-0 transition-all duration-200"
              style={{ color: sector.color }}
            >
              {sector.percentage}%
            </p>

            {/* Value */}
            <p className="text-xs text-muted-foreground flex-shrink-0">
              ₹{(sector.value / 1000).toFixed(0)}K
            </p>
          </div>
        );
      })}
    </div>
  );
}
