import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { PortfolioChart, SectorData } from "./PortfolioChart";
import { PortfolioLegend } from "./PortfolioLegend";
import { PerformanceGraph } from "./PerformanceGraph";

export function PortfolioVisualization() {
  const [hoveredSector, setHoveredSector] = useState<string | null>(null);
  const [visibleSectors, setVisibleSectors] = useState<Set<string>>(new Set(["Technology", "Banking", "Energy", "Healthcare", "Consumer", "Others"]));
  const [selectedPeriod, setSelectedPeriod] = useState(() => {
    try {
      return localStorage.getItem("ayush_portfolio_timeframe") || "1M";
    } catch (e) {
      return "1M";
    }
  });

  // Persist selection
  useEffect(() => {
    try {
      localStorage.setItem("ayush_portfolio_timeframe", selectedPeriod);
    } catch (e) {
      // ignore
    }
  }, [selectedPeriod]);

  const holdings = [
    {
      name: "Reliance Industries",
      sector: "Energy",
      sectorColor: "bg-orange-500/20 text-orange-400",
      quantity: 50,
      avgPrice: 2450,
      currentPrice: 2680,
      totalValue: 134000,
      gainLoss: 9.4,
      signal: "buy",
    },
    {
      name: "TCS",
      sector: "IT",
      sectorColor: "bg-blue-500/20 text-blue-400",
      quantity: 25,
      avgPrice: 3200,
      currentPrice: 3580,
      totalValue: 89500,
      gainLoss: 11.9,
      signal: "hold",
    },
    {
      name: "HDFC Bank",
      sector: "Banking",
      sectorColor: "bg-yellow-500/20 text-yellow-400",
      quantity: 100,
      avgPrice: 1650,
      currentPrice: 1580,
      totalValue: 158000,
      gainLoss: -4.2,
      signal: "sell",
    },
  ];

  const sectors: SectorData[] = [
    { name: "Technology", percentage: 35, value: 85800, color: "#3B82F6", lightColor: "#60A5FA" },
    { name: "Banking", percentage: 25, value: 61280, color: "#FFD700", lightColor: "#FFE55C" },
    { name: "Energy", percentage: 15, value: 36852, color: "#F97316", lightColor: "#FB923C" },
    { name: "Healthcare", percentage: 12, value: 29484, color: "#10B981", lightColor: "#34D399" },
    { name: "Consumer", percentage: 8, value: 19654, color: "#8B5CF6", lightColor: "#A78BFA" },
    { name: "Others", percentage: 5, value: 12284, color: "#64748B", lightColor: "#94A3B8" },
  ];

  const performanceData = [
    { label: "Jan 1", demoValue: 215000, actualValue: 210000 },
    { label: "Jan 8", demoValue: 225000, actualValue: 232000 },
    { label: "Jan 15", demoValue: 232000, actualValue: 245000 },
    { label: "Jan 22", demoValue: 238500, actualValue: 241000 },
    { label: "Jan 29", demoValue: 242000, actualValue: 248000 },
  ];

  const handleSectorToggle = (sector: string) => {
    const newVisible = new Set(visibleSectors);
    if (newVisible.has(sector)) {
      newVisible.delete(sector);
    } else {
      newVisible.add(sector);
    }
    setVisibleSectors(newVisible);
  };

  const totalValue = 245680;

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 border-t border-accent-green/10">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold text-foreground text-left">Your Investment Portfolio</h2>
          <span className="inline-block px-3 py-1.5 rounded-full border border-yellow-500/50 bg-yellow-500/10 text-yellow-400 text-sm font-semibold">
            📊 Demo Portfolio
          </span>
        </div>
        <p className="text-muted-foreground">Real-time performance tracking with AI-powered insights</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Left Column - Asset Allocation */}
        <div className="p-8 bg-[#1a1f2e]/40 border border-accent-green/10 rounded-2xl">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-foreground mb-2">Asset Allocation</h3>
            <p className="text-sm text-muted-foreground">Sector-wise portfolio distribution</p>
          </div>

          <PortfolioChart 
            sectors={sectors} 
            totalValue={totalValue} 
            hoveredSector={hoveredSector}
            onSectorHover={setHoveredSector}
          />

          <PortfolioLegend
            sectors={sectors}
            hoveredSector={hoveredSector}
            visibleSectors={visibleSectors}
            onSectorHover={setHoveredSector}
            onSectorToggle={handleSectorToggle}
          />
        </div>

        {/* Right Column - Performance Graph */}
        <div className="p-8 bg-[#1a1f2e]/40 border border-accent-green/10 rounded-2xl">
          <PerformanceGraph
            data={performanceData}
            selectedPeriod={selectedPeriod}
            onPeriodChange={setSelectedPeriod}
          />
        </div>
      </div>

      {/* Holdings Table */}
      <div className="p-8 bg-[#1a1f2e]/40 border border-accent-green/10 rounded-2xl overflow-hidden">
        <h3 className="text-xl font-bold text-foreground mb-6">Your Holdings</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-accent-green/10">
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Stock</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Sector</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Qty</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Avg Price</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Current</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Value</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Gain/Loss</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-muted-foreground">Signal</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((holding, idx) => (
                <tr key={idx} className="border-b border-accent-green/5 hover:bg-accent-green/5 transition-colors">
                  <td className="py-4 px-4 text-sm font-medium text-foreground">{holding.name}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${holding.sectorColor}`}>
                      {holding.sector}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-muted-foreground text-right">{holding.quantity}</td>
                  <td className="py-4 px-4 text-sm text-muted-foreground text-right">₹{holding.avgPrice.toLocaleString()}</td>
                  <td className="py-4 px-4 text-sm text-muted-foreground text-right">₹{holding.currentPrice.toLocaleString()}</td>
                  <td className="py-4 px-4 text-sm font-semibold text-foreground text-right">₹{holding.totalValue.toLocaleString()}</td>
                  <td className={`py-4 px-4 text-sm font-semibold text-right ${holding.gainLoss > 0 ? "text-accent-green" : "text-red-500"}`}>
                    {holding.gainLoss > 0 ? "+" : ""}{holding.gainLoss.toFixed(1)}%
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${
                      holding.signal === "buy" ? "bg-accent-green/20 text-accent-green" :
                      holding.signal === "hold" ? "bg-yellow-500/20 text-yellow-400" :
                      "bg-red-500/20 text-red-400"
                    }`}>
                      {holding.signal === "buy" ? "🟢 Buy" : holding.signal === "hold" ? "🟡 Hold" : "🔴 Sell"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="mt-6 flex items-center gap-2 px-4 py-2 border border-dashed border-accent-green/30 rounded-lg text-accent-green hover:border-accent-green/60 hover:bg-accent-green/5 transition-all">
          <Plus className="w-4 h-4" />
          <span className="text-sm font-medium">Add More</span>
        </button>
      </div>
    </div>
  );
}
