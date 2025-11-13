import * as React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { Search, LifeBuoy, Mail } from "lucide-react";

export default function Help() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Help & Support</h1>
            <p className="text-muted-foreground mt-1">Find answers, guides, and contact options for AlphaEdge.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-72">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-muted-foreground"><Search className="w-4 h-4" /></div>
              <input aria-label="Search help" className="w-full pl-10 pr-4 py-2 rounded-full bg-secondary text-foreground" placeholder="Search articles, features, and guides" />
            </div>
            <button onClick={() => navigate('/contact')} className="px-4 py-2 rounded-full bg-accent-green text-background font-semibold">Contact Support</button>
          </div>
        </div>

        <section className="grid gap-6 md:grid-cols-3 mb-8">
          <article className="p-6 rounded-2xl" style={{ background: '#0f1724', border: '1px solid rgba(45,51,68,1)' }}>
            <div className="flex items-center gap-3 mb-4"><LifeBuoy className="w-5 h-5 text-accent-green" /><h3 className="font-semibold text-foreground">Getting Started</h3></div>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>How to connect your brokerage accounts</li>
              <li>Understanding your dashboard and AI signals</li>
              <li>Managing notifications and alerts</li>
            </ul>
          </article>

          <article className="p-6 rounded-2xl" style={{ background: '#0f1724', border: '1px solid rgba(45,51,68,1)' }}>
            <div className="flex items-center gap-3 mb-4"><Search className="w-5 h-5 text-accent-green" /><h3 className="font-semibold text-foreground">Troubleshooting</h3></div>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>Why am I not seeing my portfolio data?</li>
              <li>Fixing authentication and login issues</li>
              <li>Resolving chart rendering problems</li>
            </ul>
          </article>

          <article className="p-6 rounded-2xl" style={{ background: '#0f1724', border: '1px solid rgba(45,51,68,1)' }}>
            <div className="flex items-center gap-3 mb-4"><Mail className="w-5 h-5 text-accent-green" /><h3 className="font-semibold text-foreground">Contact & SLA</h3></div>
            <p className="text-sm text-muted-foreground">For account and billing issues, reach out to support@alphaedge.com. For enterprise inquiries, contact sales@alphaedge.com.</p>
          </article>
        </section>

        <section className="p-6 rounded-2xl" style={{ background: '#0d1117', border: '1px solid rgba(45,51,68,1)' }}>
          <h3 className="text-lg font-semibold text-foreground">Popular Articles</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="p-4 rounded-md" style={{ background: '#0f1724' }}>
              <h4 className="font-semibold text-foreground">How AI signals are generated</h4>
              <p className="text-sm text-muted-foreground mt-1">A short explainer on data sources, model confidence, and interpretation.</p>
            </div>
            <div className="p-4 rounded-md" style={{ background: '#0f1724' }}>
              <h4 className="font-semibold text-foreground">Managing subscription and billing</h4>
              <p className="text-sm text-muted-foreground mt-1">Steps to change plans, view invoices, and troubleshoot payments.</p>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
