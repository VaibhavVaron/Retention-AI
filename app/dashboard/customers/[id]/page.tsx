'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Sparkles, 
  TrendingDown, 
  Calendar, 
  Mail, 
  Building, 
  Activity, 
  AlertTriangle,
  History,
  ShieldCheck,
  TrendingUp,
  LifeBuoy
} from 'lucide-react';
import { useApp } from '@/lib/context';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CustomerDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { customers, getCustomerMetricHistory, campaigns } = useApp();

  // Find customer by ID
  const customer = customers.find(c => c.id === id);
  const historyData = getCustomerMetricHistory(id);

  // Find campaigns related to this customer
  const relatedCampaigns = campaigns.filter(c => c.customerId === id);

  // If customer doesn't exist, show an error state
  if (!customer) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 glass-card">
        <AlertTriangle size={48} className="text-rose-500 mb-4 animate-pulse" />
        <h2 className="text-lg font-bold mb-1">Customer Profile Not Found</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 max-w-xs">
          The requested customer record does not exist in our systems or has been removed.
        </p>
        <Link 
          href="/dashboard/customers"
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition"
        >
          <ArrowLeft size={14} />
          Back to Database
        </Link>
      </div>
    );
  }

  // Calculate trends for details stats
  const isDeclining = customer.riskScore >= 40;

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Back link & Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <Link 
          href="/dashboard/customers"
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition font-medium"
        >
          <ArrowLeft size={14} />
          Back to Registry
        </Link>

        <Link
          href={`/dashboard/campaigns?customerId=${customer.id}`}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/10 transition border-shine"
        >
          <Sparkles size={14} />
          Run AI Retention Wizard
        </Link>
      </div>

      {/* Customer Profile Banner */}
      <div className="glass-card p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div className="flex items-center gap-4">
          <img 
            src={customer.avatar} 
            alt={customer.name} 
            className="w-16 h-16 rounded-xl object-cover ring-2 ring-indigo-500/20"
          />
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">{customer.name}</h2>
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                customer.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-slate-500/10 text-slate-500'
              }`}>
                {customer.status}
              </span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex flex-wrap gap-x-4 gap-y-1">
              <span className="flex items-center gap-1"><Building size={12} /> {customer.company}</span>
              <span className="flex items-center gap-1"><Mail size={12} /> {customer.email}</span>
              <span className="flex items-center gap-1"><Calendar size={12} /> Partner since {customer.joinedDate}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-row md:flex-col gap-6 w-full md:w-auto border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 pt-4 md:pt-0 md:pl-8 justify-between">
          <div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Industry Verticals</div>
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{customer.industry}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Estimated Lifetime Value</div>
            <div className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">${customer.lifetimeValue.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Details KPIs + Analytics Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Risk Cards & Drivers */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Churn Score Gauge */}
          <div className="glass-card p-6 flex flex-col items-center text-center">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-full text-left">Churn Risk Index</h3>
            
            <div className="relative mt-6 flex items-center justify-center">
              {/* Outer circular indicator */}
              <svg className="w-36 h-36 transform -rotate-90">
                <circle 
                  cx="72" cy="72" r="64" 
                  className="stroke-slate-100 dark:stroke-slate-800" 
                  strokeWidth="8" fill="transparent"
                />
                <circle 
                  cx="72" cy="72" r="64" 
                  className={`transition-all duration-1000 ${
                    customer.riskScore >= 70 ? 'stroke-rose-500' : customer.riskScore >= 40 ? 'stroke-amber-500' : 'stroke-emerald-500'
                  }`} 
                  strokeWidth="8" fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 64}`}
                  strokeDashoffset={`${2 * Math.PI * 64 * (1 - customer.riskScore / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-extrabold">{customer.riskScore}%</span>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mt-1 ${
                  customer.riskCategory === 'High' 
                    ? 'bg-rose-500/10 text-rose-500' 
                    : customer.riskCategory === 'Medium' 
                    ? 'bg-amber-500/10 text-amber-500' 
                    : 'bg-emerald-500/10 text-emerald-500'
                }`}>
                  {customer.riskCategory} Risk
                </span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 mt-6 leading-relaxed max-w-[200px]">
              {isDeclining 
                ? 'Behavioral trends indicate high probability of contract termination within 60 days.' 
                : 'Customer metrics are stable, and engagement remains consistent.'}
            </p>
          </div>

          {/* Active Risk Factors */}
          <div className="glass-card p-6">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-4">
              <AlertTriangle className="text-amber-500" size={14} />
              Churn Indicators
            </h3>
            
            {customer.riskFactors.length === 0 ? (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-[10px] text-emerald-600 dark:text-emerald-400">
                <ShieldCheck size={14} className="flex-shrink-0" />
                <span>No negative activity indicators detected. The customer is currently stable.</span>
              </div>
            ) : (
              <div className="space-y-2.5">
                {customer.riskFactors.map((factor, i) => (
                  <div key={i} className="flex gap-2.5 p-3 rounded-lg bg-rose-500/5 border border-rose-500/10 text-[11px] text-rose-700 dark:text-rose-300 font-light">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0"></span>
                    <span>{factor}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Recharts Trend Plots & Campaign History */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Metric Charts Card */}
          <div className="glass-card p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold">Usage & Log-in Trend Analytics</h3>
                <p className="text-[10px] text-slate-400 font-light">Historical correlation of login frequency and usage score</p>
              </div>
              <div className="flex items-center gap-1 text-[10px] font-semibold text-rose-500 px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 rounded">
                <TrendingDown size={11} />
                <span>Declining Activity</span>
              </div>
            </div>

            <div className="h-64 w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.15)" />
                  <XAxis dataKey="date" stroke="rgba(156, 163, 175, 0.5)" fontSize={10} tickLine={false} />
                  <YAxis stroke="rgba(156, 163, 175, 0.5)" fontSize={10} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                      borderColor: 'rgba(255, 255, 255, 0.08)',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '11px'
                    }}
                  />
                  <Legend verticalAlign="top" height={36} fontSize={10} />
                  <Line 
                    type="monotone" 
                    dataKey="usageScore" 
                    name="Usage Utilization (%)"
                    stroke="#6366f1" 
                    strokeWidth={2.5} 
                    activeDot={{ r: 6 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="loginFrequency" 
                    name="Logins (30d)"
                    stroke="#0ea5e9" 
                    strokeWidth={2.5} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="openTickets" 
                    name="Open Tickets"
                    stroke="#ef4444" 
                    strokeWidth={2} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Customer Specific Campaigns History */}
          <div className="glass-card p-6">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-4">
              <History size={14} />
              Churn Mitigation History
            </h3>

            {relatedCampaigns.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                <Mail size={24} className="text-slate-400 dark:text-slate-600 mb-2" />
                <span className="text-xs font-medium">No retention campaigns run for this customer</span>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 max-w-[260px] leading-relaxed">
                  Run an AI campaign draft to address this customer&apos;s exact alert factors.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {relatedCampaigns.map((camp) => (
                  <div 
                    key={camp.id} 
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">{camp.name}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                        Type: {camp.type} • Offer: <span className="font-medium text-indigo-500">{camp.discountOffer}</span>
                      </div>
                      <div className="text-[9px] text-slate-400 mt-0.5">Created on {new Date(camp.createdAt).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        camp.status === 'Sent' 
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' 
                          : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20'
                      }`}>
                        {camp.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
