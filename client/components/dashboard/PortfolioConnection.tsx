import { useState } from "react";
import { BrokerCard } from "./BrokerCard";
import { LinkIcon } from "lucide-react";

export function PortfolioConnection() {
  const [selectedBroker, setSelectedBroker] = useState<string | null>(null);

  const brokers = [
    {
      id: "zerodha",
      name: "Zerodha",
      tagline: "India's No.1 Broker",
      brandColor: "#387ED1",
      logo: null,
      features: [
        "Instant portfolio sync",
        "Real-time updates",
        "Secure OAuth 2.0",
        "Auto trade reconciliation",
        "Holdings & P&L sync",
      ],
      status: "popular" as const,
      connectionCount: 45230,
      connectionSpeed: "⚡ Connects in <30 seconds",
    },
    {
      id: "groww",
      name: "Groww",
      tagline: "Simple & Transparent",
      brandColor: "#00D09C",
      logo: null,
      features: [
        "One-tap connection",
        "Real-time portfolio tracking",
        "Zero commission trades",
        "Instant fund transfers",
        "Complete holdings view",
      ],
      status: "available" as const,
      connectionCount: 28540,
      connectionSpeed: "⚡ Connects in <30 seconds",
    },
    {
      id: "upstox",
      name: "Upstox",
      tagline: "Invest Smart",
      brandColor: "#6C5CE7",
      logo: null,
      features: [
        "Seamless account linking",
        "Real-time market data",
        "Advanced charting tools",
        "Multi-account support",
        "Instant confirmations",
      ],
      status: "available" as const,
      connectionCount: 18920,
      connectionSpeed: null,
    },
    {
      id: "angel-one",
      name: "Angel One",
      tagline: "Trusted by Millions",
      brandColor: "#E94A3F",
      logo: null,
      features: [
        "Direct account sync",
        "Real-time holdings",
        "Smart order management",
        "Instant notifications",
        "Portfolio analytics",
      ],
      status: "available" as const,
      connectionCount: 15670,
      connectionSpeed: null,
    },
    {
      id: "icici-direct",
      name: "ICICI Direct",
      tagline: "Backed by ICICI Bank",
      brandColor: "#F37F21",
      logo: null,
      features: [
        "Bank-backed security",
        "Instant portfolio sync",
        "Real-time P&L tracking",
        "Smart investment tools",
        "Integrated banking",
      ],
      status: "available" as const,
      connectionCount: 12340,
      connectionSpeed: null,
    },
    {
      id: "hdfc-securities",
      name: "HDFC Securities",
      tagline: "India's Leading Bank",
      brandColor: "#004C8F",
      logo: null,
      features: [
        "Secure authentication",
        "Real-time portfolio tracking",
        "Advanced analytics",
        "Multi-account management",
        "Integrated wealth services",
      ],
      status: "coming-soon" as const,
      connectionCount: 0,
      connectionSpeed: null,
    },
  ];

  const handleBrokerConnect = (brokerName: string) => {
    setSelectedBroker(brokerName);
    // In a real app, this would open OAuth flow or modal
    console.log(`Connecting to ${brokerName}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 border-t border-accent-green/10">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-green/30 to-accent-green/10 border-2 border-accent-green/50 flex items-center justify-center">
            <LinkIcon className="w-10 h-10 text-accent-green" />
          </div>
        </div>

        <h2 className="text-4xl font-bold text-foreground mb-4">Connect Your Real Portfolio</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
          Link your broker account to get personalized AI market intelligence based on YOUR actual holdings
        </p>
        <p className="text-sm text-muted-foreground">
          &nbsp;Bank-grade encryption • We never access withdrawal
          rights
        </p>
      </div>

      {/* Broker Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {brokers.map((broker) => (
          <BrokerCard
            key={broker.id}
            name={broker.name}
            tagline={broker.tagline}
            brandColor={broker.brandColor}
            logo={broker.logo}
            features={broker.features}
            status={broker.status}
            connectionCount={broker.connectionCount}
            connectionSpeed={broker.connectionSpeed}
            onConnect={() => handleBrokerConnect(broker.name)}
          />
        ))}
      </div>

      {/* Additional Information */}
      <div className="bg-[#1a1f2e]/40 border border-accent-green/10 rounded-2xl p-8 text-center">
        <h3 className="text-xl font-bold text-foreground mb-3">Why Connect Your Portfolio?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold text-accent-green mb-2">📊</div>
            <p className="text-sm text-muted-foreground">
              Get AI-powered market intelligence tailored to YOUR actual holdings, not generic predictions
            </p>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent-green mb-2">🚀</div>
            <p className="text-sm text-muted-foreground">
              Receive real-time alerts when market conditions change and opportunities emerge
            </p>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent-green mb-2">🏆</div>
            <p className="text-sm text-muted-foreground">
              Track your portfolio performance against market benchmarks and improve your strategy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
