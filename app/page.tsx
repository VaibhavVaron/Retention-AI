'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldAlert, 
  Send, 
  TrendingUp, 
  UploadCloud, 
  ArrowRight, 
  Activity, 
  Check, 
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Star
} from 'lucide-react';
import { useApp } from '@/lib/context';

export default function LandingPage() {
  const { theme, toggleTheme } = useApp();
  
  // ROI Calculator state
  const [mrr, setMrr] = useState(50000);
  const [churnRate, setChurnRate] = useState(5);
  
  // Calculate savings assuming RetentionAI recovers 35% of churned revenue
  const annualChurn = mrr * (churnRate / 100) * 12;
  const annualSavings = Math.round(annualChurn * 0.35);
  const monthlySavings = Math.round(annualSavings / 12);

  const features = [
    {
      title: 'Predictive Churn Scoring',
      desc: 'Our behavior scoring algorithm monitors ticket spikes, login frequency dips, and spend drops to score risk.',
      icon: ShieldAlert,
      color: 'from-rose-500 to-orange-500',
    },
    {
      title: 'Gemini-Powered Campaigns',
      desc: 'Generate hyper-personalized emails and discount structures addressing each customer\'s exact pain points.',
      icon: Send,
      color: 'from-indigo-500 to-purple-500',
    },
    {
      title: 'Real-time Ingest Pipeline',
      desc: 'Drag & drop CSV files or connect direct database streams to update cohort analytics in seconds.',
      icon: UploadCloud,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Revenue Retention Analytics',
      desc: 'Track metrics like MRR-at-risk, campaigns conversion rates, and overall cohort LTV trends in one dashboard.',
      icon: TrendingUp,
      color: 'from-emerald-500 to-teal-500',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#030712] text-slate-100 radial-grid relative">
      {/* Background ambient glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      {/* Top Navbar */}
      <header className="container mx-auto px-6 h-20 flex items-center justify-between border-b border-slate-800/60 z-30">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-indigo-500 to-cyan-500 p-2 rounded-lg text-white">
            <Activity size={20} className="animate-pulse" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            RetentionAI
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#calculator" className="hover:text-white transition">ROI Calculator</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30 transition-all duration-200 border-shine"
          >
            Launch Console
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-16 pb-20 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-300 text-xs font-medium mb-6">
          <Sparkles size={12} className="text-indigo-400" />
          <span>Introducing Gemini-Powered Retention Campaigns</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Stop Customer Churn Before It Happens
        </h1>
        
        <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
          Predict churn risk scores instantly. Auto-generate tailored, conversion-focused retention campaigns driven by Google Gemini. Retain revenue in minutes.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 border-shine"
          >
            Start Free Trial
            <ArrowRight size={18} />
          </Link>
          <a
            href="#calculator"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg font-semibold border border-slate-700 hover:border-slate-500 bg-slate-900/40 hover:bg-slate-900/80 transition-all flex items-center justify-center gap-2"
          >
            Calculate ROI
          </a>
        </div>

        {/* Floating Mockup Preview */}
        <div className="mt-16 max-w-5xl mx-auto p-2 rounded-2xl border border-slate-800 bg-slate-900/30 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
          <div className="absolute -inset-px bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl opacity-10 group-hover:opacity-20 transition duration-500"></div>
          <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
            {/* Mock Dashboard Window Header */}
            <div className="h-10 border-b border-slate-900 px-4 bg-slate-900/30 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/70"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/70"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/70"></span>
              </div>
              <div className="text-[10px] text-slate-500 font-mono">retention-ai-dashboard-v1</div>
              <div className="w-12"></div>
            </div>
            
            {/* Mock Dashboard Visual */}
            <div className="p-4 sm:p-6 text-left grid grid-cols-1 md:grid-cols-3 gap-6 bg-gradient-to-b from-slate-950 to-slate-900">
              <div className="col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold text-slate-400">High Risk Customer Alerts</div>
                  <span className="text-[10px] text-rose-400 font-semibold px-2 py-0.5 bg-rose-500/10 rounded-full border border-rose-500/20">Critical: Churn Alert</span>
                </div>
                
                <div className="space-y-2">
                  {[
                    { name: 'Sarah Jenkins', company: 'Acme Corp', risk: 84, status: 'Usage down 45%' },
                    { name: 'David Chen', company: 'Globex Inc', risk: 72, status: 'Billing issue unresolved' },
                  ].map((mock, i) => (
                    <div key={i} className="p-3 rounded-lg border border-slate-800/80 bg-slate-900/60 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold flex items-center justify-center">{mock.name[0]}</div>
                        <div>
                          <div className="text-xs font-medium text-white">{mock.name}</div>
                          <div className="text-[9px] text-slate-500">{mock.company} • {mock.status}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-xs font-bold text-rose-400">{mock.risk}%</div>
                          <div className="text-[9px] text-slate-500 font-semibold">Churn Risk</div>
                        </div>
                        <div className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-[10px] font-semibold text-white transition flex items-center gap-1 cursor-pointer">
                          <Sparkles size={9} />
                          Write Campaign
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="border-l border-slate-800/60 pl-0 md:pl-6 space-y-3">
                <div className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  <Sparkles size={12} className="text-indigo-400" />
                  Gemini Personalized Draft
                </div>
                <div className="p-3 rounded-lg border border-indigo-500/15 bg-indigo-500/5 text-[10px] space-y-2">
                  <div className="text-slate-400 border-b border-slate-800/80 pb-1.5 font-medium">Subject: Custom workspace call for Acme Corp</div>
                  <p className="text-slate-300 leading-relaxed font-light">
                    &quot;Hi Sarah, noticed Acme Corp platform activity decreased by 45%. I've checked into your support tickets... Here is 20% off for 3 months...&quot;
                  </p>
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[9px] text-slate-500">Draft Status</span>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-semibold text-[8px]">Auto-Optimized</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="container mx-auto px-6 py-20 border-t border-slate-900/60 relative z-10 scroll-mt-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Built for Revenue & Retention Managers</h2>
          <p className="mt-3 text-slate-400 font-light">Stop losing recurring revenue. Access predictions and actions inside a unified glassmorphic system.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="p-6 rounded-2xl border border-slate-800/80 bg-slate-900/30 backdrop-blur-md hover:border-slate-700/80 transition duration-300 relative group">
              <div className="absolute top-0 right-0 h-24 w-24 bg-indigo-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-indigo-500/10 transition-all duration-300"></div>
              <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${f.color} flex items-center justify-center text-white shadow-md mb-6`}>
                <f.icon size={20} />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 font-light leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="calculator" className="container mx-auto px-6 py-20 border-t border-slate-900/60 relative z-10 scroll-mt-10">
        <div className="max-w-4xl mx-auto p-8 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-lg shadow-xl grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
              <TrendingUp className="text-indigo-400" />
              ROI Savings Estimator
            </h2>
            <p className="text-sm text-slate-400 font-light mb-6">
              Adjust your monthly recurring revenue and estimated annual churn rate to calculate how much ARR RetentionAI can recover.
            </p>

            <div className="space-y-6">
              {/* MRR Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">Monthly Revenue (MRR)</span>
                  <span className="text-indigo-400">${mrr.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="500000"
                  step="5000"
                  value={mrr}
                  onChange={(e) => setMrr(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Churn Rate Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">Monthly Churn Rate</span>
                  <span className="text-rose-400">{churnRate}%</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  step="0.5"
                  value={churnRate}
                  onChange={(e) => setChurnRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center text-center p-6 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Estimated Saved Revenue</span>
            <div className="mt-4 text-4xl font-extrabold text-indigo-400">${annualSavings.toLocaleString()}</div>
            <span className="text-xs text-slate-500 mt-1">saved annually (ARR)</span>
            
            <div className="mt-6 h-px w-full bg-slate-800"></div>

            <div className="mt-6 flex justify-between w-full text-xs font-light text-slate-400 px-2">
              <div className="text-left">
                <div>Monthly Saved:</div>
                <div className="text-sm font-bold text-white mt-1">${monthlySavings.toLocaleString()}</div>
              </div>
              <div className="text-right border-l border-slate-800 pl-6">
                <div>Estimated Recovery:</div>
                <div className="text-sm font-bold text-emerald-400 mt-1">35% average</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Matrix */}
      <section id="pricing" className="container mx-auto px-6 py-20 border-t border-slate-900/60 relative z-10 scroll-mt-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Flexible SaaS Pricing Plans</h2>
          <p className="mt-3 text-slate-400 font-light">Unlock high-accuracy predictions and automated campaign flows built to scale.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Plan 1 */}
          <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-md flex flex-col">
            <h3 className="text-base font-semibold text-white">Starter</h3>
            <p className="mt-2 text-xs text-slate-500 font-light">For early stage companies tracking churn.</p>
            <div className="mt-6 flex items-baseline">
              <span className="text-3xl font-extrabold text-white">$49</span>
              <span className="text-slate-500 text-xs font-light ml-1">/month</span>
            </div>
            
            <ul className="mt-8 space-y-4 text-xs font-light text-slate-400 flex-1">
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Up to 1,000 tracked customers</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Core churn analytics dashboard</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> 50 AI campaigns / month</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Standard CSV imports</li>
            </ul>

            <Link href="/dashboard" className="mt-8 w-full text-center px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-900/60 hover:bg-slate-900 text-xs font-semibold text-white transition">
              Get Started
            </Link>
          </div>

          {/* Plan 2 - Pro (Popular) */}
          <div className="p-8 rounded-2xl border border-indigo-500 bg-indigo-500/5 backdrop-blur-md flex flex-col relative">
            <div className="absolute top-0 right-6 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-indigo-500 text-[10px] font-bold text-white uppercase tracking-wider">Popular</div>
            <h3 className="text-base font-semibold text-white">Growth</h3>
            <p className="mt-2 text-xs text-slate-400 font-light">For mid-market SaaS & recurring products.</p>
            <div className="mt-6 flex items-baseline">
              <span className="text-3xl font-extrabold text-white">$149</span>
              <span className="text-slate-400 text-xs font-light ml-1">/month</span>
            </div>
            
            <ul className="mt-8 space-y-4 text-xs font-light text-slate-300 flex-1">
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Up to 10,000 customers</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Advanced segment analysis</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Unlimited Gemini campaign drafts</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Custom integration endpoints</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Weekly automated churn alerts</li>
            </ul>

            <Link href="/dashboard" className="mt-8 w-full text-center px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition border-shine shadow-lg shadow-indigo-600/10">
              Try Growth Free
            </Link>
          </div>

          {/* Plan 3 */}
          <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-md flex flex-col">
            <h3 className="text-base font-semibold text-white">Enterprise</h3>
            <p className="mt-2 text-xs text-slate-500 font-light">For teams needing scale and dedicated support.</p>
            <div className="mt-6 flex items-baseline">
              <span className="text-3xl font-extrabold text-white">Custom</span>
            </div>
            
            <ul className="mt-8 space-y-4 text-xs font-light text-slate-400 flex-1">
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Unlimited customers</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Dedicated custom AI model tuning</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> SLA support + integration engineer</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-indigo-400" /> Multi-organization admin settings</li>
            </ul>

            <a href="mailto:sales@retentionai.com" className="mt-8 w-full text-center px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-900/60 hover:bg-slate-900 text-xs font-semibold text-white transition">
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 py-8 bg-slate-950/40 text-center text-xs text-slate-500 font-light relative z-10">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-indigo-500" />
            <span className="font-semibold text-slate-400">RetentionAI</span>
            <span>© 2026. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Support API</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
