import { Check, Clock, Link, Bell, User } from "lucide-react";

interface BrokerCardProps {
  name: string;
  tagline: string;
  brandColor: string;
  logo: string | null;
  features: string[];
  status: "available" | "coming-soon" | "popular";
  connectionCount: number;
  connectionSpeed: string | null;
  onConnect: () => void;
}

export function BrokerCard({
  name,
  tagline,
  brandColor,
  features,
  status,
  connectionCount,
  connectionSpeed,
  onConnect,
}: BrokerCardProps) {
  const isAvailable = status === "available";
  const isPopular = status === "popular";
  const isComingSoon = status === "coming-soon";

  return (
    <div
      className={`relative p-8 rounded-2xl border-2 transition-all duration-300 group ${
        isAvailable || isPopular
          ? "bg-[#1a1f2e]/40 border-transparent hover:border-accent-green/50 hover:shadow-lg hover:shadow-accent-green/20 hover:-translate-y-1"
          : "bg-[#0d0f17]/60 border-[#1a1f2e]/50 opacity-75"
      }`}
      style={
        isAvailable || isPopular
          ? {
              borderColor: `${brandColor}33`,
              backgroundImage: `radial-gradient(circle at top right, ${brandColor}08, transparent)`,
            }
          : {}
      }
    >
      {/* Status Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#1a1f2e] shadow-none animate-pulse" style={{ boxShadow: "0 0 0 0 rgba(26, 25, 25, 0)" }}>
          <p className="text-xs font-bold flex items-center gap-1" style={{ color: "rgba(146, 162, 177, 1)" }}>
            <span>⭐ Most Popular</span>
          </p>
        </div>
      )}

      {isComingSoon && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#1a1f2e] border border-muted-foreground/30">
          <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Coming Soon
          </p>
        </div>
      )}

      <div className="pt-4">
        {/* Broker Name & Logo */}
        <div className="text-center mb-6">
          <h3
            className="text-2xl font-bold mb-1"
            style={{ color: brandColor }}
          >
            {name}
          </h3>
          <p className="text-sm text-muted-foreground">{tagline}</p>
        </div>

        {/* Connection Info */}
        <div className="flex flex-col gap-2 mb-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2 justify-center">
            <User className="w-4 h-4" />
            <span>{connectionCount.toLocaleString()} AlphaEdge users connected</span>
          </div>

          {connectionSpeed && (
            <div className="flex items-center gap-2 justify-center">
              <span>⚡</span>
              <span style={{ color: "#fbbf24" }}>{connectionSpeed}</span>
            </div>
          )}
        </div>

        {/* Features List */}
        <div className="space-y-3 mb-8 py-6 border-y border-accent-green/10">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <Check className="w-4 h-4 text-accent-green flex-shrink-0 mt-0.5" />
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </div>

        {/* Connect Button */}
        <button
          onClick={onConnect}
          disabled={isComingSoon}
          className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
            isAvailable || isPopular
              ? "hover:scale-105 hover:shadow-lg"
              : "cursor-not-allowed"
          }`}
          style={{
            backgroundImage:
              isAvailable || isPopular
                ? `linear-gradient(135deg, ${brandColor}, ${brandColor}dd)`
                : undefined,
            backgroundColor:
              isComingSoon ? "#1a1f2e" : undefined,
            color: isComingSoon ? "white" : "#0d1117",
          }}
        >
          {isComingSoon ? (
            <>
              <Bell className="w-4 h-4" />
              Notify Me When Available
            </>
          ) : (
            <>
              <Link className="w-4 h-4" />
              Connect with {name}
            </>
          )}
        </button>

        {/* Trust Indicators */}
        <div className="mt-6 pt-6 border-t border-accent-green/10 space-y-2">
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <span>🔒 Bank-grade</span>
            <span>⚡ 1-click</span>
            <span>✅ Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
