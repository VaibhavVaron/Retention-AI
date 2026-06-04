'use client';

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  ComposedChart,
  Line,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Zap, 
  HeartHandshake, 
  Activity,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '@/lib/context';

export default function AnalyticsPage() {
  const { customers, campaigns, summary } = useApp();

  const activeCustomers = customers.filter(c => c.status === 'Active');

  // 1. Stacked Churn Risk MRR Over Time (Mock data representing trend)
  const mrrTrendData = [
    { date: 'Jan', SecuredMRR: 28000, AtRiskMRR: 4000 },
    { date: 'Feb', SecuredMRR: 30000, AtRiskMRR: 3500 },
    { date: 'Mar', SecuredMRR: 32000, AtRiskMRR: 5200 },
    { date: 'Apr', SecuredMRR: 34000, AtRiskMRR: 6400 },
    { date: 'May', SecuredMRR: 35800, AtRiskMRR: summary.revenueAtRisk },
  ];

  // 2. Churn Driver Risk Frequency Analysis
  const riskFactorsTally = customers.reduce((acc: Record<string, number>, curr) => {
    if (curr.status === 'Active' && curr.riskFactors) {
      curr.riskFactors.forEach(factor => {
        let label = 'Other Alert';
        if (factor.toLowerCase().includes('login') || factor.toLowerCase().includes('frequency')) {
          label = 'Low Login Activity';
        } else if (factor.toLowerCase().includes('ticket') || factor.toLowerCase().includes('support')) {
          label = 'High Support Volume';
        } else if (factor.toLowerCase().includes('usage') || factor.toLowerCase().includes('feature')) {
          label = 'Low Feature Adoption';
        } else if (factor.toLowerCase().includes('billing') || factor.toLowerCase().includes('credit') || factor.toLowerCase().includes('card')) {
          label = 'Billing Issues';
        } else if (factor.toLowerCase().includes('renewal') || factor.toLowerCase().includes('contract')) {
          label = 'Contract Renewal Risk';
        }
        acc[label] = (acc[label] || 0) + 1;
      });
    }
    return acc;
  }, {});

  const driversChartData = Object.keys(riskFactorsTally).map(key => ({
    name: key,
    count: riskFactorsTally[key]
  })).sort((a, b) => b.count - a.count);

  // 3. Campaign Performance Conversion Chart
  // Combines bar (campaign sent count) with line (conversion rate %)
  const campaignPerformanceData = [
    { name: 'Email VIP', Sent: 25, ConversionRate: 32 },
    { name: 'Onboarding Help', Sent: 18, ConversionRate: 48 },
    { name: 'Loyalty Discount', Sent: 35, ConversionRate: 20 },
    { name: 'Feedback Survey', Sent: 12, ConversionRate: 15 },
  ];

  // Industry Risk counts
  const industryRiskData = activeCustomers.reduce((acc: Record<string, { total: number, high: number }>, curr) => {
    if (!acc[curr.industry]) {
      acc[curr.industry] = { total: 0, high: 0 };
    }
    acc[curr.industry].total++;
    if (curr.riskCategory === 'High') {
      acc[curr.industry].high++;
    }
    return acc;
  }, {});

  const industryArray = Object.keys(industryRiskData).map(key => ({
    name: key,
    total: industryRiskData[key].total,
    highRisk: industryRiskData[key].high,
    percentRisk: Math.round((industryRiskData[key].high / industryRiskData[key].total) * 100)
  })).sort((a, b) => b.percentRisk - a.percentRisk);

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-sm font-semibold">Predictive Analytics Console</h2>
          <p className="text-[10px] text-slate-400 font-light">Deep-dive analysis of churn risk vectors and retention campaign ROI</p>
        </div>
      </div>

      {/* Grid: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Stacked MRR Health Chart */}
        <div className="glass-card p-6 flex flex-col">
          <div className="mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Secured vs At-Risk Monthly Revenue</h3>
            <p className="text-[10px] text-slate-400 font-light mt-0.5">Historical monthly trends highlighting active MRR status</p>
          </div>

          <div className="h-64 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mrrTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSecured" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.01}/>
                  </linearGradient>
                  <linearGradient id="colorAtRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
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
                <Area 
                  type="monotone" 
                  dataKey="SecuredMRR" 
                  name="Secured Contract Value ($)"
                  stroke="#6366f1" 
                  fillOpacity={1} 
                  fill="url(#colorSecured)" 
                  stackId="1"
                />
                <Area 
                  type="monotone" 
                  dataKey="AtRiskMRR" 
                  name="At-Risk Contract Value ($)"
                  stroke="#ef4444" 
                  fillOpacity={1} 
                  fill="url(#colorAtRisk)" 
                  stackId="1"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Churn Drivers Breakdown */}
        <div className="glass-card p-6 flex flex-col">
          <div className="mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active Churn Drivers</h3>
            <p className="text-[10px] text-slate-400 font-light mt-0.5">Most common warnings triggers currently flagged in user accounts</p>
          </div>

          <div className="h-64 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={driversChartData} 
                layout="vertical"
                margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.15)" horizontal={false} />
                <XAxis type="number" stroke="rgba(156, 163, 175, 0.5)" fontSize={10} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="rgba(156, 163, 175, 0.5)" fontSize={10} tickLine={false} width={120} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    borderColor: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '11px'
                  }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} maxBarSize={30}>
                  {driversChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : index === 1 ? '#f59e0b' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Campaign Performance Analytics */}
        <div className="glass-card p-6 flex flex-col">
          <div className="mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Retention Campaign Conversion Rates</h3>
            <p className="text-[10px] text-slate-400 font-light mt-0.5">Number of campaigns dispatched vs successful account retention (%)</p>
          </div>

          <div className="h-64 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={campaignPerformanceData} margin={{ top: 10, right: -10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.15)" />
                <XAxis dataKey="name" stroke="rgba(156, 163, 175, 0.5)" fontSize={10} tickLine={false} />
                <YAxis yAxisId="left" stroke="rgba(156, 163, 175, 0.5)" fontSize={10} tickLine={false} label={{ value: 'Sent Count', angle: -90, position: 'insideLeft', offset: 10, style: {fontSize: '9px', fill: 'gray'} }} />
                <YAxis yAxisId="right" orientation="right" stroke="rgba(156, 163, 175, 0.5)" fontSize={10} tickLine={false} label={{ value: 'Conversion Rate %', angle: 90, position: 'insideRight', offset: 10, style: {fontSize: '9px', fill: 'gray'} }} />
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
                <Bar yAxisId="left" dataKey="Sent" name="Campaigns Sent" fill="#a5b4fc" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Line yAxisId="right" type="monotone" dataKey="ConversionRate" name="Conversion Rate (%)" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sector Health Cohort Matrix */}
        <div className="glass-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Sector Health Metric Matrix</h3>
            <p className="text-[10px] text-slate-400 font-light mt-0.5">Ratio of high-risk customers segmented by industry vertical</p>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-center mt-6">
            {industryArray.map((ind, idx) => (
              <div key={idx} className="flex items-center justify-between p-3.5 rounded-lg bg-slate-50/50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg text-white ${
                    ind.percentRisk >= 60 
                      ? 'bg-rose-500' 
                      : ind.percentRisk >= 30 
                      ? 'bg-amber-500' 
                      : 'bg-emerald-500'
                  }`}>
                    {ind.percentRisk >= 50 ? <TrendingDown size={14} /> : <ShieldCheck size={14} />}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">{ind.name} Industry</div>
                    <div className="text-[9px] text-slate-500">{ind.highRisk} at-risk of {ind.total} monitored accounts</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold">{ind.percentRisk}%</span>
                  <div className="text-[9px] text-slate-500 mt-0.5">Risk Ratio</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
