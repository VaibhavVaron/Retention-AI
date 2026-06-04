'use client';

import React, { useState } from 'react';
import { 
  Settings, 
  Key, 
  Building, 
  Bell, 
  Database,
  CheckCircle,
  Sliders,
  Mail,
  MessageSquare,
  CreditCard
} from 'lucide-react';

export default function SettingsPage() {
  // Input Mock States
  const [apiKey, setApiKey] = useState('gsk_gemini_prod_xxxxxxxxxxxxxx');
  const [resendKey, setResendKey] = useState('re_92Jksd_xxxxxxxxxxxxxxxx');
  const [stripeHook, setStripeHook] = useState('whsec_xxxxxxxxxxxxxxxxxxxxxx');
  
  const [orgName, setOrgName] = useState('Acme Corporation');
  const [orgDomain, setOrgDomain] = useState('acme-corp.com');
  const [riskThreshold, setRiskThreshold] = useState(70);
  
  const [slackAlerts, setSlackAlerts] = useState(true);
  const [autoDraft, setAutoDraft] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2500);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 animate-fade-in-up">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-sm font-semibold">Workspace settings</h2>
          <p className="text-[10px] text-slate-400 font-light">Manage integrations, configure predictive indices, and set communication tokens</p>
        </div>
        
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/10 transition border-shine"
        >
          Save Configuration
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-2 animate-fade-in-up">
          <CheckCircle size={15} />
          <span>Workspace configuration updated successfully. All changes saved.</span>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Org Details & Thresholds */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Org details card */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3">
              <Building size={14} />
              Organization Profile
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-600 dark:text-slate-400">Organization Name</label>
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-600 dark:text-slate-400">Primary Domain</label>
                <input
                  type="text"
                  value={orgDomain}
                  onChange={(e) => setOrgDomain(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Core API keys integrations */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3">
              <Key size={14} />
              API Key Integrations
            </h3>

            <div className="space-y-4 text-xs font-mono">
              <div className="space-y-1.5 font-sans">
                <label className="font-semibold text-slate-600 dark:text-slate-400 flex items-center justify-between">
                  <span>Google Gemini API Token</span>
                  <span className="text-[10px] text-emerald-500 font-semibold px-2 py-0.5 bg-emerald-500/10 rounded-full">Connected</span>
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none font-mono text-[11px]"
                />
              </div>

              <div className="space-y-1.5 font-sans">
                <label className="font-semibold text-slate-600 dark:text-slate-400 flex items-center justify-between">
                  <span>Resend (Email Campaigns Provider) key</span>
                  <span className="text-[10px] text-slate-400 font-semibold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full">Optional</span>
                </label>
                <input
                  type="password"
                  value={resendKey}
                  onChange={(e) => setResendKey(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none font-mono text-[11px]"
                />
              </div>

              <div className="space-y-1.5 font-sans">
                <label className="font-semibold text-slate-600 dark:text-slate-400 flex items-center justify-between">
                  <span>Stripe Ingestion Webhook Secret</span>
                  <span className="text-[10px] text-indigo-500 font-semibold px-2 py-0.5 bg-indigo-500/10 rounded-full">Listening</span>
                </label>
                <input
                  type="password"
                  value={stripeHook}
                  onChange={(e) => setStripeHook(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none font-mono text-[11px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Predictive Parameters & Notifications */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Threshold Parameters */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3">
              <Sliders size={14} />
              Predictive Thresholds
            </h3>

            <div className="space-y-4 text-xs font-sans">
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-semibold">
                  <span className="text-slate-500">High-Risk Churn Alert Limit</span>
                  <span className="text-rose-500 font-bold">{riskThreshold}% score</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="90"
                  step="5"
                  value={riskThreshold}
                  onChange={(e) => setRiskThreshold(Number(e.target.value))}
                  className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <p className="text-[9px] text-slate-400 leading-normal font-light">
                  Accounts exceeding this limit will trigger real-time warning indicators on dashboard lists.
                </p>
              </div>
            </div>
          </div>

          {/* Trigger Alert Checkboxes */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3">
              <Bell size={14} />
              Notifications & Triggers
            </h3>

            <div className="space-y-3 text-xs font-sans">
              
              <label className="flex items-start gap-3 cursor-pointer p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
                <input
                  type="checkbox"
                  checked={slackAlerts}
                  onChange={(e) => setSlackAlerts(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <div className="space-y-0.5">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                    <MessageSquare size={12} className="text-indigo-400" /> Slack Integrations Alerts
                  </span>
                  <p className="text-[9px] text-slate-400 leading-normal font-light">Dispatch Slack warnings for high-risk accounts.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
                <input
                  type="checkbox"
                  checked={autoDraft}
                  onChange={(e) => setAutoDraft(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <div className="space-y-0.5">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                    <Mail size={12} className="text-indigo-400" /> Auto-Draft Campaigns
                  </span>
                  <p className="text-[9px] text-slate-400 leading-normal font-light">Automatically write campaign drafts using Gemini when churn score peaks.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
                <input
                  type="checkbox"
                  checked={weeklyDigest}
                  onChange={(e) => setWeeklyDigest(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <div className="space-y-0.5">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                    <Database size={12} className="text-indigo-400" /> Weekly email digests
                  </span>
                  <p className="text-[9px] text-slate-400 leading-normal font-light">Send summaries of aggregate MRR at-risk every Friday.</p>
                </div>
              </label>

            </div>
          </div>
        </div>

      </div>
    </form>
  );
}
