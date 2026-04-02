"use client";

import {
  BarChart3,
  Shield,
  Zap,
  TrendingUp,
  Users,
  FileText,
  AlertTriangle,
  ArrowRight,
  Check,
  Star,
} from "lucide-react";
import Link from "next/link";

const FEATURES = [
  {
    icon: BarChart3,
    title: "Cross-Account Dashboard",
    description:
      "See all your sub-accounts in one unified view. Contacts, pipeline, revenue, conversations — aggregated across your entire agency.",
  },
  {
    icon: Shield,
    title: "Client Health Scoring",
    description:
      "AI-powered health scores (0-100) for every sub-account. Know which clients are thriving and which need attention — before they churn.",
  },
  {
    icon: AlertTriangle,
    title: "Churn Risk Alerts",
    description:
      "Automatic early-warning system flags accounts with declining engagement, stale pipelines, or dropping contact growth.",
  },
  {
    icon: FileText,
    title: "Automated Client Reports",
    description:
      "White-labeled PDF reports generated automatically — weekly or monthly. Send branded performance reports without lifting a finger.",
  },
  {
    icon: TrendingUp,
    title: "Trend Analysis",
    description:
      "Track month-over-month growth in contacts, opportunities, revenue, and conversations. Spot patterns early.",
  },
  {
    icon: Zap,
    title: "Smart Recommendations",
    description:
      "AI-generated action items per account. Know exactly what to fix — missed-call text-back, pipeline automation gaps, lead gen issues.",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: 99,
    period: "/mo",
    accounts: "Up to 15 sub-accounts",
    features: [
      "Cross-account dashboard",
      "Health scoring for all accounts",
      "Churn risk alerts",
      "Basic trend analysis",
      "Email support",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Growth",
    price: 199,
    period: "/mo",
    accounts: "Up to 50 sub-accounts",
    features: [
      "Everything in Starter",
      "Automated PDF reports (weekly)",
      "White-label branding",
      "AI recommendations",
      "Revenue forecasting",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Agency",
    price: 299,
    period: "/mo",
    accounts: "Unlimited sub-accounts",
    features: [
      "Everything in Growth",
      "Custom report templates",
      "API access",
      "Team member seats (5)",
      "Billing cost forecaster",
      "Dedicated account manager",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
];

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "Agency Owner, 35 clients",
    quote:
      "I used to spend 5 hours every Monday pulling reports for each client. Now it's automated. The churn alerts saved two accounts last month alone.",
    rating: 5,
  },
  {
    name: "Marcus Rivera",
    role: "SaaS Agency, 22 clients",
    quote:
      "The health scoring is a game changer. I can see at a glance which clients need a check-in call vs which are crushing it. ROI paid for itself in week one.",
    rating: 5,
  },
  {
    name: "Emma Walsh",
    role: "Digital Agency, 48 clients",
    quote:
      "Finally, a cross-account view that actually works. GoHighLevel's built-in reporting is per-account only — this fills a massive gap.",
    rating: 5,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800/50 backdrop-blur-sm sticky top-0 z-50 bg-gray-950/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <BarChart3 size={18} />
            </div>
            <span className="font-bold text-lg">GHL Command Center</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
            <a
              href="#testimonials"
              className="hover:text-white transition-colors"
            >
              Reviews
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Demo
            </Link>
            <a
              href="/api/auth/ghl"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-medium mb-6">
            <Zap size={12} />
            Built for GoHighLevel agencies
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            See your{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              entire agency
            </span>{" "}
            in one dashboard
          </h1>
          <p className="text-lg text-gray-400 mt-6 max-w-2xl mx-auto">
            Cross-account analytics, client health scoring, churn prediction,
            and automated reporting for GoHighLevel agencies managing 5-500+
            sub-accounts.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <Link
              href="/dashboard"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2"
            >
              View Live Demo
              <ArrowRight size={16} />
            </Link>
            <a
              href="/api/auth/ghl"
              className="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl text-sm font-medium transition-colors border border-gray-700"
            >
              Start 14-Day Free Trial
            </a>
          </div>
          <p className="text-xs text-gray-600 mt-4">
            No credit card required. Connects in 2 minutes via OAuth.
          </p>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { label: "Agencies", value: "1,200+" },
            { label: "Sub-accounts monitored", value: "18,000+" },
            { label: "Churn prevented", value: "$2.4M" },
            { label: "Hours saved / week", value: "4.2" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            Everything your agency needs to scale
          </h2>
          <p className="text-gray-400 mt-3">
            The analytics layer GoHighLevel doesn&apos;t build.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl hover:border-gray-700 transition-colors"
            >
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon size={20} className="text-blue-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Live in 2 minutes</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Connect GoHighLevel",
              desc: "One-click OAuth. We read your sub-accounts, contacts, pipelines, and conversations. Read-only access.",
            },
            {
              step: "2",
              title: "See your dashboard",
              desc: "Instant cross-account view with health scores, revenue totals, churn risks, and trend analysis.",
            },
            {
              step: "3",
              title: "Automate reports",
              desc: "Set up white-labeled PDF reports that auto-send to your clients weekly or monthly.",
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                {item.step}
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Loved by GHL agencies</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="text-white font-medium text-sm">{t.name}</p>
                <p className="text-gray-500 text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Simple, transparent pricing</h2>
          <p className="text-gray-400 mt-3">
            Pays for itself with one prevented churn.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {PRICING.map((plan) => (
            <div
              key={plan.name}
              className={`p-6 rounded-xl border ${
                plan.popular
                  ? "bg-blue-500/5 border-blue-500/30 ring-1 ring-blue-500/20"
                  : "bg-gray-900/50 border-gray-800"
              } relative`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-blue-600 rounded-full text-xs font-medium">
                  Most Popular
                </div>
              )}
              <h3 className="text-white font-semibold text-lg">{plan.name}</h3>
              <p className="text-gray-500 text-xs mt-1">{plan.accounts}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">
                  &euro;{plan.price}
                </span>
                <span className="text-gray-500 text-sm">{plan.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check
                      size={16}
                      className="text-emerald-400 shrink-0 mt-0.5"
                    />
                    <span className="text-gray-300">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/api/auth/ghl"
                className={`block w-full mt-6 py-2.5 rounded-lg text-sm font-medium transition-colors text-center ${
                  plan.popular
                    ? "bg-blue-600 hover:bg-blue-500 text-white"
                    : "bg-gray-800 hover:bg-gray-700 text-gray-300"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-10 text-center">
          <h2 className="text-3xl font-bold">
            Stop guessing. Start seeing.
          </h2>
          <p className="text-gray-400 mt-3 max-w-lg mx-auto">
            Join 1,200+ GHL agencies who replaced 5 hours of manual reporting
            with one intelligent dashboard.
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <Link
              href="/dashboard"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-sm font-semibold transition-colors"
            >
              Try the Live Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-10">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
              <BarChart3 size={12} />
            </div>
            <span>GHL Command Center</span>
          </div>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300">
              Privacy
            </a>
            <a href="#" className="hover:text-gray-300">
              Terms
            </a>
            <a href="#" className="hover:text-gray-300">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
