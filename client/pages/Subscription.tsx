import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  ShieldCheck,
  Check,
  X,
  Star,
  Trophy,
  Target,
  Users,
  TrendingUp,
  Zap,
  Quote,
  MapPin,
  BadgeCheck,
  Play,
  Rocket,
  Info,
  Mail,
  GraduationCap,
  Video,
  FileText,
  Lock,
  CreditCard,
  EyeOff,
  RefreshCw,
  Building2,
  User,
  Phone,
  Briefcase,
  Send,
  Clock,
  ChevronDown,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

function useInViewAnimation() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref as React.RefObject<HTMLElement>;
}

export default function Subscription() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [annual, setAnnual] = useState(false);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [enterpriseModalOpen, setEnterpriseModalOpen] = useState(false);
  const [enterpriseSubmitting, setEnterpriseSubmitting] = useState(false);
  const [enterpriseSuccess, setEnterpriseSuccess] = useState(false);
  const [openFeatures, setOpenFeatures] = useState<Record<string, boolean>>({});
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const heroRef = useInViewAnimation();
  const gridRef = useInViewAnimation();
  const tableRef = useInViewAnimation();

  function FaqItem({ q, a, idx, openIndexState }: { q: string; a: string; idx: number; openIndexState: [number | null, React.Dispatch<React.SetStateAction<number | null>>]; }) {
    const [openIndex, setOpenIndex] = openIndexState;
    const isOpen = openIndex === idx;
    const contentRef = useRef<HTMLDivElement | null>(null);
    const [maxHeight, setMaxHeight] = useState<string>("0px");

    useEffect(() => {
      // when closed, ensure scrollTop reset for content
      if (!isOpen && contentRef.current) contentRef.current.scrollTop = 0;
    }, [isOpen]);

    useEffect(() => {
      const update = () => {
        if (isOpen && contentRef.current) {
          // force a reflow to get accurate scrollHeight
          const h = contentRef.current.scrollHeight;
          setMaxHeight(`${h}px`);
        } else {
          setMaxHeight("0px");
        }
      };

      update();
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }, [isOpen]);

    return (
      <div className="bg-[#1a1f2e]/50 border border-[#6fff9b]/15 rounded-lg overflow-hidden transition-all duration-300 mb-4">
        <button
          aria-expanded={isOpen}
          onClick={() => setOpenIndex(isOpen ? null : idx)}
          className="w-full flex items-center justify-between px-7 py-6 text-left hover:bg-[#1a1f2e]/70 transition-all duration-300"
        >
          <div className="text-[17px] font-semibold text-white leading-[1.4]">{q}</div>
          <ChevronDown className={`w-6 h-6 text-[#6fff9b] transform transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`} />
        </button>

        <div
          ref={contentRef}
          style={{ maxHeight: maxHeight, padding: isOpen ? "0 28px 24px" : "0 28px 0", opacity: isOpen ? 1 : 0 }}
          className="text-[#b5b5b5] text-[15px] leading-[1.7] overflow-hidden transition-all duration-300"
        >
          <div className="pt-4 pb-2">{a}</div>
        </div>
      </div>
    );
  }

  useEffect(() => {
    // Ensure billing toggle sticky on mobile when scrolled past hero
    const handleScroll = () => {
      const heroHeight = (heroRef.current as HTMLElement)?.getBoundingClientRect?.().height ?? 0;
      const el = document.querySelector(".billing-toggle-sticky");
      if (!el) return;
      if (window.scrollY > heroHeight) el.classList.add("sticky-on");
      else el.classList.remove("sticky-on");
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const plans = useMemo(
    () => [
      {
        id: "free",
        name: "Free",
        tagline: "Discovery Tier",
        monthly: 0,
        yearly: 0,
        features: [
          "3 sector predictions per week",
          "48-hour delayed alerts",
          "Basic sentiment dashboard",
          "Historical accuracy stats (72%)",
          "Educational content access",
          "Community leaderboard",
        ],
        limitations: ["No real-time alerts", "No portfolio integration", "Top 5 sectors only"],
        ctaLabel: "Get Started Free",
        ctaVariant: "ghost",
      },
      {
        id: "basic",
        name: "Basic",
        tagline: "For Active Investors",
        monthly: 299,
        yearly: 2999,
        yearlyOriginal: 3588,
        features: [
          "Everything in Free, plus:",
          "Unlimited real-time predictions",
          "All 15+ sectors covered",
          "Confidence scoring details",
          "5 custom watchlists",
          "Weekly intelligence report (PDF)",
          "Basic AI chatbot",
          "Push notifications (email + SMS)",
        ],
        ctaLabel: "Start 14-Day Free Trial",
        ctaVariant: "semi",
      },
      {
        id: "pro",
        name: "Pro",
        tagline: "For Serious Traders",
        monthly: 999,
        yearly: 9999,
        yearlyOriginal: 11988,
        features: [
          "Everything in Basic, plus:",
          "1-hour early access",
          "Auto portfolio sync (Zerodha, Groww, Upstox, HDFC)",
          "Personalized impact analysis",
          "What-if simulator (unlimited)",
          "Advanced AI assistant",
          "API access (100 calls/day)",
          "Custom alerts & integrations",
        ],
        ctaLabel: "Start 7-Day Free Trial",
        ctaVariant: "primary",
        featured: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        tagline: "For Institutions",
        monthly: null,
        yearly: null,
        features: [
          "Everything in Pro, plus:",
          "Unlimited API calls",
          "White-label solution",
          "Custom AI models",
          "Multi-user licenses (10-1000+)",
          "99.99% SLA uptime",
          "Dedicated account manager",
        ],
        ctaLabel: "Contact Sales",
        ctaVariant: "outline",
      },
    ],
    [],
  );

  const handleChoosePlan = (planId: string) => {
    if (planId === "enterprise") {
      setEnterpriseModalOpen(true);
      return;
    }

    setLoadingPlan(planId);
    try {
      const stored = localStorage.getItem("alphaedge-user");
      const parsed = stored ? JSON.parse(stored) : null;
      if (parsed) {
        const chosen = plans.find((p) => p.id === planId);
        parsed.plan = chosen?.name ?? "Free";
        localStorage.setItem("alphaedge-user", JSON.stringify(parsed));
        toast({ title: "Subscription updated", description: `Your plan has been set to ${parsed.plan}.` });
        setTimeout(() => window.location.reload(), 800);
      } else {
        toast({ title: "Not signed in", description: "Please sign in to manage subscriptions." });
        navigate(`/signup?plan=${planId}`);
      }
    } catch (err) {
      console.error(err);
      toast({ title: "Upgrade failed", description: "Something went wrong. Please try again." });
    } finally {
      setLoadingPlan(null);
    }
  };

  // Enterprise form state
  const [enterpriseForm, setEnterpriseForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    employees: "",
    aum: "",
    useCase: "",
    message: "",
  });

  const submitEnterprise = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setEnterpriseSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 900));
      setEnterpriseSuccess(true);
      toast({ title: "Request Sent", description: "We'll contact you within 24 hours." });
      setTimeout(() => {
        setEnterpriseModalOpen(false);
        setEnterpriseSuccess(false);
      }, 1200);
    } catch (err) {
      console.error(err);
      toast({ title: "Failed", description: "Could not send request." });
    } finally {
      setEnterpriseSubmitting(false);
    }
  };

  const pricingId = (p: any) => p.id;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <header ref={heroRef as any} className="relative overflow-hidden" style={{ background: "linear-gradient(180deg,#0d1117 0%,#1a1f2e 100%)" }}>
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center gap-3 justify-center mb-4">
            <Sparkles className="w-4 h-4 text-[#6fff9b]" />
            <div className="text-xs font-bold tracking-widest text-[#6fff9b] uppercase">TRANSPARENT PRICING</div>
          </div>
          <h1 className="text-white font-extrabold leading-tight mx-auto" style={{ fontSize: 48, maxWidth: 800, lineHeight: 1.2 }}>
            Gain the Edge Before the Market Moves
          </h1>
          <p className="mx-auto text-[#b5b5b5] mt-6" style={{ maxWidth: 700, fontSize: 20, lineHeight: 1.6 }}>
            From curious investor to data-driven trader. Choose the plan that fits your journey.
          </p>

          <div className="mt-12 flex items-center justify-center billing-toggle-sticky transition-all">
            <div className="inline-flex items-center bg-[#1a1f2e]/60 border border-[#6fff9b]/20 rounded-2xl p-1 relative">
              <button
                onClick={() => setAnnual(false)}
                className={`px-4 md:px-8 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${!annual ? "bg-gradient-to-r from-[#6fff9b] to-[#4ade80] text-[#0d1117] font-semibold shadow-lg" : "text-[#b5b5b5] hover:text-white hover:bg-[#1a1f2e]/40"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-4 md:px-8 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${annual ? "bg-gradient-to-r from-[#6fff9b] to-[#4ade80] text-[#0d1117] font-semibold shadow-lg" : "text-[#b5b5b5] hover:text-white hover:bg-[#1a1f2e]/40"}`}
              >
                Annual
              </button>
              <div className="absolute -top-3 right-0 transform translate-x-4">
                {annual && (
                  <div className="bg-[#10B981] text-white px-3 py-1 text-[10px] font-bold uppercase rounded-full animate-pulse">SAVE 17%</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <section ref={gridRef as any} className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mb-20 items-stretch">
          {plans.map((p, idx) => {
            const featured = p.featured;
            const price = annual ? p.yearly ?? null : p.monthly ?? null;
            const shownCount = 5;
            const hasMore = p.features.length > shownCount;
            const isOpen = !!openFeatures[p.id];

            return (
              <div
                key={p.id}
                className={`rounded-2xl p-8 transform transition-all duration-300 h-full flex flex-col ${featured ? "relative z-10 shadow-2xl" : "shadow-lg"}`}
                style={{
                  background: featured
                    ? "radial-gradient(ellipse at center, rgba(111,255,155,0.06), transparent) , #1a1f2e"
                    : "#1a1f2e",
                  border: `1px solid rgba(111,255,155,${featured ? "0.35" : "0.18"})`,
                  boxShadow: featured ? "0 12px 48px rgba(0,0,0,0.5)" : undefined,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = "0 16px 60px rgba(111,255,155,0.14)";
                  el.style.transform = "translateY(-6px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = featured ? "0 12px 48px rgba(0,0,0,0.5)" : "";
                  el.style.transform = "translateY(0)";
                }}
              >
                {featured && (
                  <>
                    {/* Decorative ribbon badge - top-left */}
                    {/* Floating recommended pill - top center */}
                    <div style={{ position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)" }}>
                      <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#6fff9b] to-[#4ade80] px-5 py-2 rounded-full shadow-lg text-[#0d1117] font-bold text-sm">
                        <Star className="w-4 h-4" /> RECOMMENDED
                      </div>
                    </div>
                  </>
                )}

                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-2xl font-bold text-white">{p.name}</div>
                    <div className="text-xs uppercase tracking-wider mt-1 text-[#6b7280]">{p.tagline}</div>
                  </div>

                  <div className="text-right">
                    {/* For custom/enterprise pricing we keep compact display */}
                    <div className="text-sm text-[#6b7280]">{price === null ? "Custom" : annual ? "/yr" : "/mo"}</div>
                    {annual && p.yearlyOriginal && (
                      <div className="text-xs text-[#6b7280] line-through mt-1">₹{p.yearlyOriginal}</div>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex-1">
                  <ul className="flex flex-col space-y-3 text-sm text-[#e5e7eb]">
                    {p.features.slice(0, shownCount).map((f: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#6fff9b] flex-shrink-0 mt-1" />
                        <div style={{ lineHeight: 1.4 }}>{f}</div>
                      </li>
                    ))}

                    {hasMore && !isOpen && (
                      <li className="pt-2">
                        <button onClick={() => setOpenFeatures({ ...openFeatures, [p.id]: true })} className="text-sm text-[#6fff9b] font-semibold">+{p.features.length - shownCount} more</button>
                      </li>
                    )}

                    {isOpen && (
                      <div className="mt-3 space-y-3">
                        {p.features.slice(shownCount).map((f: string, i: number) => (
                          <div key={i} className="flex items-start gap-3 text-sm text-[#e5e7eb]">
                            <Check className="w-5 h-5 text-[#6fff9b] flex-shrink-0 mt-1" />
                            <div style={{ lineHeight: 1.4 }}>{f}</div>
                          </div>
                        ))}
                        <button onClick={() => setOpenFeatures({ ...openFeatures, [p.id]: false })} className="mt-2 text-xs text-[#9ca3af]">Show less</button>
                      </div>
                    )}
                  </ul>
                </div>

                {/* Value boxes and badges */}
                <div className="mt-6">
                  {p.yearlyOriginal && annual && (
                    <div className="mb-3 text-xs inline-flex items-center gap-2 bg-[#10B981]/10 border border-[#10B981]/30 px-3 py-2 rounded-md text-[#10B981]">
                      <Trophy className="w-4 h-4" /> SAVE ₹{(p.yearlyOriginal - (p.yearly ?? 0))}
                    </div>
                  )}

                  {p.ctaLabel && (
                    <>
                      {p.id === "enterprise" ? (
                        <button onClick={() => setEnterpriseModalOpen(true)} className="w-full py-3 rounded-lg border-2 border-[#6fff9b]/60 text-[#6fff9b] font-semibold hover:bg-[#6fff9b]/10 transition-all glow-green">
                          {p.ctaLabel}
                        </button>
                      ) : (
                        <button
                          onClick={() => handleChoosePlan(p.id)}
                          disabled={loadingPlan === p.id}
                          className={`w-full rounded-lg font-semibold transition-all ${p.featured ? "bg-gradient-to-r from-[#6fff9b] to-[#4ade80] text-[#0d1117] shadow-2xl py-4 text-lg flex items-center justify-center glow-button glow-green" : p.ctaVariant === "ghost" ? "py-3 border-2 border-[#6fff9b]/60 text-[#6fff9b] bg-transparent glow-outline" : "py-3 bg-[#6fff9b]/20 border-2 border-[#6fff9b]/60 text-white glow-green"}`}
                        >
                          {loadingPlan === p.id ? "Processing..." : p.ctaLabel}
                        </button>
                      )}
                    </>
                  )}

                  {p.id === "free" && (
                    <div className="mt-4 text-xs italic text-[#6b7280] flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#10B981]" /> Perfect for testing AlphaEdge</div>
                  )}

                  {p.id === "enterprise" && (
                    <div className="mt-4 text-xs text-[#b5b5b5]">Custom pricing available. Contact sales for large teams.</div>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        <section ref={tableRef as any} className="mb-20">
          <div className="max-w-6xl mx-auto px-4 py-8 rounded-xl bg-[#1a1f2e]/60 border border-[#6fff9b]/15 shadow-lg">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-white">Compare All Plans</h2>
              <p className="text-[#b5b5b5] mt-2">Side-by-side feature comparison</p>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full table-fixed border-collapse">
                <thead className="bg-[#1a1f2e]/80 sticky top-0">
                  <tr className="border-b border-[#6fff9b]/20">
                    <th className="text-left p-4 w-1/3">Feature</th>
                    <th className="text-center p-4">Free</th>
                    <th className="text-center p-4">Basic</th>
                    <th className="text-center p-4 bg-[#6fff9b]/10">Pro <Star className="inline-block w-4 h-4 ml-2 text-[#6fff9b]" /></th>
                    <th className="text-center p-4">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Predictions per Week", values: ["3", "Unlimited", "Unlimited", "Unlimited"] },
                    { feature: "Real-Time Alerts", values: ["48hr delay", "15-min early", "1-hr early", "Instant"] },
                    { feature: "Portfolio Sync", values: ["No", "Manual only", "Auto-sync", "Auto-sync"] },
                    { feature: "AI Assistant", values: ["No", "Basic", "Advanced", "Custom-trained"] },
                    { feature: "API Access", values: ["No", "No", "100 calls/day", "Unlimited"] },
                    { feature: "User Seats", values: ["1", "1", "1", "10-1000+"] },
                    { feature: "Support", values: ["Community", "Email (48hr)", "Email + Slack (24hr)", "Dedicated Manager"] },
                    { feature: "White-Label", values: ["No", "No", "No", "Yes"] },
                    { feature: "Uptime SLA", values: ["No", "No", "No", "99.99%"] },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-[#6fff9b]/8 hover:bg-[#1a1f2e]/40 transition-colors">
                      <td className="p-4 text-[#e5e7eb] font-semibold">{row.feature}</td>
                      {row.values.map((v, j) => (
                        <td key={j} className="p-4 text-center text-sm text-[#e5e7eb]">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>

                <tfoot>
                  <tr className="bg-[#1a1f2e]/80">
                    <td className="p-4" />
                    <td className="p-4">
                      <button onClick={() => navigate('/signup?plan=free')} className="w-full py-3 rounded-lg border-2 border-[#6fff9b]/60 text-[#6fff9b] glow-outline hover:neon-glow">Get Started</button>
                    </td>
                    <td className="p-4">
                      <button onClick={() => navigate('/signup?plan=basic')} className="w-full py-3 rounded-lg bg-[#6fff9b]/20 border-2 border-[#6fff9b]/60 text-white glow-green">Start Trial</button>
                    </td>
                    <td className="p-4">
                      <button onClick={() => navigate('/signup?plan=pro')} className="w-full py-3 rounded-lg bg-gradient-to-r from-[#6fff9b] to-[#4ade80] text-[#0d1117] font-bold shadow-lg glow-button glow-green">Start Trial</button>
                    </td>
                    <td className="p-4">
                      <button onClick={() => setEnterpriseModalOpen(true)} className="w-full py-3 rounded-lg border-2 border-[#6fff9b]/60 text-[#6fff9b] glow-green">Contact Sales</button>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
            <article className="p-6 rounded-xl bg-[#1a1f2e]/50 border border-[#3B82F6]/25">
              <div className="w-20 h-20 rounded-full bg-[#3B82F6]/10 flex items-center justify-center mb-4">
                <GraduationCap className="w-8 h-8 text-[#3B82F6]" />
              </div>
              <h3 className="text-lg font-semibold text-white">AlphaEdge Academy</h3>
              <p className="text-sm text-[#b5b5b5] mt-2">20-hour video course on mastering predictive investing. Get certified as an AlphaEdge Analyst.</p>
              <div className="mt-4 text-2xl font-bold text-[#3B82F6]">₹4,999 <span className="text-sm text-[#6b7280]">one-time</span></div>
              <button className="mt-6 w-full py-3 rounded-md border-2 border-[#3B82F6]/60 text-[#3B82F6] glow-blue">Enroll Now</button>
            </article>

            <article className="p-6 rounded-xl bg-[#1a1f2e]/50 border border-[#F59E0B]/25">
              <div className="w-20 h-20 rounded-full bg-[#F59E0B]/10 flex items-center justify-center mb-4">
                <Video className="w-8 h-8 text-[#F59E0B]" />
              </div>
              <h3 className="text-lg font-semibold text-white">Expert Consultation</h3>
              <p className="text-sm text-[#b5b5b5] mt-2">Personal video call with AlphaEdge analyst. Get portfolio review and personalized strategy.</p>
              <div className="mt-4 text-2xl font-bold text-[#F59E0B]">₹2,999 <span className="text-sm text-[#6b7280]">per hour</span></div>
              <button className="mt-6 w-full py-3 rounded-md border-2 border-[#F59E0B]/60 text-[#F59E0B] glow-amber">Book Session</button>
            </article>

            <article className="p-6 rounded-xl bg-[#1a1f2e]/50 border border-[#7C3AED]/25">
              <div className="w-20 h-20 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-[#7C3AED]" />
              </div>
              <h3 className="text-lg font-semibold text-white">Deep-Dive Reports</h3>
              <p className="text-sm text-[#b5b5b5] mt-2">30-page custom sector analysis with 6-month forecast. Data-backed insights for major decisions.</p>
              <div className="mt-4 text-2xl font-bold text-[#7C3AED]">₹9,999 <span className="text-sm text-[#6b7280]">per report</span></div>
              <button className="mt-6 w-full py-3 rounded-md border-2 border-[#7C3AED]/60 text-[#7C3AED] glow-purple">Request Report</button>
            </article>
          </div>
        </section>

        <section className="mb-20">
          <div className="max-w-6xl mx-auto px-4 py-8 rounded-xl bg-[#0d1117]">
            <div className="grid md:grid-cols-4 gap-8 text-center items-center">
              <div>
                <Target className="mx-auto w-10 h-10 text-[#10B981] mb-2" />
                <div className="text-4xl font-bold text-white">73.2%</div>
                <div className="text-sm text-[#b5b5b5]">Prediction Accuracy</div>
                <div className="text-xs text-[#6b7280]">Last 6 months</div>
              </div>
              <div>
                <Users className="mx-auto w-10 h-10 text-[#3B82F6] mb-2" />
                <div className="text-4xl font-bold text-white">12,847</div>
                <div className="text-sm text-[#b5b5b5]">Active Investors</div>
                <div className="text-xs text-[#6b7280]">Trust AlphaEdge daily</div>
              </div>
              <div>
                <TrendingUp className="mx-auto w-10 h-10 text-[#6fff9b] mb-2" />
                <div className="text-4xl font-bold text-[#6fff9b]">₹4.2 Cr</div>
                <div className="text-sm text-[#b5b5b5]">Saved for Users</div>
                <div className="text-xs text-[#6b7280]">Combined portfolio gains</div>
              </div>
              <div>
                <Zap className="mx-auto w-10 h-10 text-[#F59E0B] mb-2" />
                <div className="text-4xl font-bold text-white">6-24hrs</div>
                <div className="text-sm text-[#b5b5b5]">Early Warning Time</div>
                <div className="text-xs text-[#6b7280]">Before mainstream news</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-3xl font-bold text-white text-center mb-6">Trusted by Thousands of Investors</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-6 rounded-xl bg-[#1a1f2e]/60 border border-[#6fff9b]/15 min-h-[260px]">
                  <Quote className="w-8 h-8 text-[#6fff9b]/40 mb-4" />
                  <p className="text-[#e5e7eb]">"AlphaEdge warned me about the tech sector dip 18 hours before it happened. I moved to defensive stocks and avoided a ₹45,000 loss."</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#6fff9b] to-[#4ade80] flex items-center justify-center font-bold">PS</div>
                    <div>
                      <div className="font-semibold text-white">Priya S.</div>
                      <div className="text-xs text-[#6b7280]">Bangalore • <span className="text-[#10B981]">Verified ✓</span></div>
                    </div>
                    <div className="ml-auto text-sm text-[#6b7280]">Basic Plan</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-24" style={{ background: '#0d1117', padding: '80px 60px 60px' }}>
          <div className="max-w-[900px] mx-auto text-center mb-6">
            <h3 className="text-[36px] font-bold text-white mb-2">Frequently Asked Questions</h3>
            <p className="text-[16px] text-[#b5b5b5] mb-12">Everything you need to know about AlphaEdge pricing</p>
          </div>

          <div className="max-w-[900px] mx-auto">
            {[
              { q: "How does the free trial work?", a: "Basic tier offers a 14-day free trial with no credit card required. You get full access to all Basic features. After 14 days, your account automatically downgrades to the Free tier unless you choose to subscribe. Pro tier offers a 7-day trial but requires a credit card - you can cancel anytime before the trial ends to avoid charges." },
              { q: "Can I switch plans anytime?", a: "Yes! You can upgrade or downgrade your plan at any time. When upgrading, you'll get immediate access to new features and only pay the prorated difference. When downgrading, the change takes effect at the end of your current billing cycle, and you'll keep access to premium features until then." },
              { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards (Visa, Mastercard, Amex), UPI, net banking, and digital wallets through our secure payment partners Razorpay and Stripe. Enterprise clients can also pay via invoice and bank transfer." },
              { q: "Is my portfolio data secure?", a: "Absolutely. We use bank-grade 256-bit SSL encryption for all data transmission. Portfolio sync uses OAuth 2.0 with read-only access - we can never execute trades or withdraw funds. Your data is encrypted at rest and we're SOC 2 Type II compliant. We NEVER sell your data to third parties." },
              { q: "What's the refund policy?", a: "We offer a 30-day money-back guarantee on all paid plans. If you're not satisfied with AlphaEdge for any reason within the first 30 days, contact support for a full refund - no questions asked. After 30 days, refunds are prorated based on unused time." },
              { q: "How accurate are your predictions?", a: "Our AI models maintain a 73.2% accuracy rate over the last 6 months across all sectors. However, past performance doesn't guarantee future results. We show confidence scores (55%, 75%, 90%, etc.) for each prediction to help you make informed decisions. Higher confidence alerts have historically been more accurate." },
              { q: "Can I use AlphaEdge for intraday trading?", a: "AlphaEdge is optimized for swing trading and positional investing (1-30 day timeframes). Our predictions focus on sector movements rather than individual stock intraday fluctuations. For best results, we recommend holding positions for at least 3-7 days based on our high-confidence alerts." },
              { q: "Do you offer discounts for students or non-profits?", a: "Yes! We offer 40% off Basic and Pro plans for verified students (with valid .edu email or student ID) and 30% off for registered non-profit organizations. Contact support@alphaedge.com with verification documents to claim your discount." },
              { q: "What happens if I exceed my API call limit?", a: "Pro plan users get 100 API calls per day. If you consistently exceed this limit, you'll receive a notification suggesting an upgrade to Enterprise with unlimited calls. Occasionally going slightly over (110-120 calls) won't affect your service, but sustained high usage will result in rate limiting to ensure fair access for all users." },
              { q: "Can I get a demo before signing up?", a: "The Free tier serves as your demo - you get 3 sector predictions per week with delayed timing to see how our system works. For Enterprise clients, we offer personalized product demos and 3-month POC (Proof of Concept) trials. Contact our sales team to schedule a demo." },
              { q: "How do I cancel my subscription?", a: "You can cancel anytime from your account settings under 'Subscription Management.' Click 'Cancel Subscription,' confirm, and you'll retain access until the end of your current billing period. No cancellation fees. We'd love to hear your feedback via the optional exit survey to help us improve." },
              { q: "What's included in the Enterprise POC?", a: "Enterprise Proof of Concept is a 3-month free trial for up to 10 users. It includes full Enterprise features: unlimited API, dedicated infrastructure, compliance reports, account manager support, and weekly strategy calls. After 3 months, we review ROI metrics together and decide on a paid contract structure." },
            ].map((item, idx) => (
              <FaqItem key={idx} q={item.q} a={item.a} idx={idx} openIndexState={[openFaqIndex, setOpenFaqIndex]} />
            ))}
          </div>
        </section>

        <section className="py-20 text-center" style={{ background: "linear-gradient(180deg,#1a1f2e,#0d1117)" }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Gain the Edge?</h2>
            <p className="text-[#b5b5b5] mb-8">Join 12,000+ investors who see market movements before they happen</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => navigate('/signup?plan=basic')} className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#6fff9b] to-[#4ade80] text-[#0d1117] font-bold shadow-2xl transform transition hover:scale-105 glow-button glow-green">
                <Rocket className="w-5 h-5" /> Start Free Trial
              </button>
              <button onClick={() => navigate('/demo')} className="inline-flex items-center gap-3 px-8 py-4 rounded-xl border-2 border-[#6fff9b]/60 text-[#6fff9b] glow-outline"> 
                <Play className="w-5 h-5" /> View Demo
              </button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-8 flex-wrap">
              <div className="flex items-center gap-2 text-[#10B981]"><ShieldCheck className="w-5 h-5" /> <span>No credit card required</span></div>
              <div className="flex items-center gap-2 text-[#10B981]"><Clock className="w-5 h-5" /> <span>Cancel anytime</span></div>
              <div className="flex items-center gap-2 text-[#10B981]"><Trophy className="w-5 h-5" /> <span>30-day money-back guarantee</span></div>
            </div>
          </div>
        </section>

      </main>

      <Footer />

      {enterpriseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setEnterpriseModalOpen(false)} />
          <div className="relative w-full max-w-3xl mx-4 bg-[#0d1117] border border-[#7C3AED]/30 rounded-2xl p-6 shadow-2xl overflow-auto max-h-[90vh] box-border break-words">
            <button className="absolute top-4 right-4 text-[#6b7280]" onClick={() => setEnterpriseModalOpen(false)}><X /></button>
            <div className="flex gap-6 break-words">
              <div className="w-20 h-20 rounded-full bg-[#7C3AED]/10 flex items-center justify-center"><Building2 className="w-8 h-8 text-[#7C3AED]" /></div>
              <div>
                <h3 className="text-2xl font-bold text-white">Let's Talk Enterprise</h3>
                <p className="text-sm text-[#b5b5b5] mt-2">Schedule a demo or start your 3-month free POC</p>
              </div>
            </div>

            <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 break-words" onSubmit={submitEnterprise}>
              <div>
                <label className="text-sm text-[#b5b5b5]">Your Name*</label>
                <div className="mt-2 relative">
                  <input required value={enterpriseForm.name} onChange={(e) => setEnterpriseForm({ ...enterpriseForm, name: e.target.value })} placeholder="John Doe" className="w-full px-3 py-2 rounded-lg bg-[#1a1f2e]/60 border border-[#7C3AED]/20" />
                </div>
              </div>

              <div>
                <label className="text-sm text-[#b5b5b5]">Work Email*</label>
                <div className="mt-2 relative">
                  <input required type="email" value={enterpriseForm.email} onChange={(e) => setEnterpriseForm({ ...enterpriseForm, email: e.target.value })} placeholder="john@company.com" className="w-full px-3 py-2 rounded-lg bg-[#1a1f2e]/60 border border-[#7C3AED]/20" />
                </div>
              </div>

              <div>
                <label className="text-sm text-[#b5b5b5]">Company Name*</label>
                <div className="mt-2 relative">
                  <input required value={enterpriseForm.company} onChange={(e) => setEnterpriseForm({ ...enterpriseForm, company: e.target.value })} placeholder="Acme Corp" className="w-full px-3 py-2 rounded-lg bg-[#1a1f2e]/60 border border-[#7C3AED]/20" />
                </div>
              </div>

              <div>
                <label className="text-sm text-[#b5b5b5]">Phone Number*</label>
                <div className="mt-2 relative">
                  <input required value={enterpriseForm.phone} onChange={(e) => setEnterpriseForm({ ...enterpriseForm, phone: e.target.value })} placeholder="+91 98765 43210" className="w-full px-3 py-2 rounded-lg bg-[#1a1f2e]/60 border border-[#7C3AED]/20" />
                </div>
              </div>

              <div>
                <label className="text-sm text-[#b5b5b5]">Company Size</label>
                <select value={enterpriseForm.employees} onChange={(e) => setEnterpriseForm({ ...enterpriseForm, employees: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#1a1f2e]/60 border border-[#7C3AED]/20">
                  <option value="">Select...</option>
                  <option>1-10</option>
                  <option>11-50</option>
                  <option>51-200</option>
                  <option>201-1000</option>
                  <option>1000+</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-[#b5b5b5]">Assets Under Management (Optional)</label>
                <select value={enterpriseForm.aum} onChange={(e) => setEnterpriseForm({ ...enterpriseForm, aum: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#1a1f2e]/60 border border-[#7C3AED]/20">
                  <option value="">Select...</option>
                  <option>Under ₹10 Cr</option>
                  <option>₹10-50 Cr</option>
                  <option>₹50-100 Cr</option>
                  <option>₹100-500 Cr</option>
                  <option>Above ₹500 Cr</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-[#b5b5b5]">Primary Use Case*</label>
                <select required value={enterpriseForm.useCase} onChange={(e) => setEnterpriseForm({ ...enterpriseForm, useCase: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#1a1f2e]/60 border border-[#7C3AED]/20">
                  <option value="">Select...</option>
                  <option>Wealth Management Firm</option>
                  <option>Hedge Fund</option>
                  <option>Family Office</option>
                  <option>Fintech Platform</option>
                  <option>Bank/NBFC</option>
                  <option>Corporate Treasury</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-[#b5b5b5]">Tell us about your needs</label>
                <textarea value={enterpriseForm.message} onChange={(e) => setEnterpriseForm({ ...enterpriseForm, message: e.target.value })} rows={4} className="w-full mt-2 px-3 py-2 rounded-lg bg-[#1a1f2e]/60 border border-[#7C3AED]/20" placeholder="I'm looking for a white-label solution for our 50-member wealth management team..." />
              </div>

              <div className="md:col-span-2">
                <div className="text-sm text-[#6b7280]">We respect your privacy. Your information is secure and will only be used to contact you about AlphaEdge Enterprise.</div>
                <button type="submit" disabled={enterpriseSubmitting} className="mt-4 w-full py-3 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white font-bold">{enterpriseSubmitting ? "Sending..." : "Request Enterprise Demo"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
