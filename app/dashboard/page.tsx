'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  DollarSign, 
  ArrowUpRight, 
  Sparkles,
  ChevronRight,
  ShieldAlert,
  UploadCloud,
  FileCheck
} from 'lucide-react';
import { useApp } from '@/lib/context';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar 
} from 'recharts';

export default function DashboardPage() {
  const { customers, summary } = useApp();

  // Get active customers
  const activeCustomers = customers.filter(c => c.status === 'Active');

  // Filter for top high risk customers to display in warnings section
  const topRisks = [...activeCustomers]
    .sort((a, b) => b.riskScore - a.riskScore)
    .slice(0, 4);

  // Group customers by risk category for Recharts bar chart
  const chartData = [
    { name: 'Low Risk (<40)', count: activeCustomers.filter(c => c.riskScore < 40).length, fill: '#10b981' },
    { name: 'Medium Risk (40-70)', count: activeCustomers.filter(c => c.riskScore >= 40 && c.riskScore < 70).length, fill: '#f59e0b' },
    { name: 'High Risk (>=70)', count: activeCustomers.filter(c => c.riskScore >= 70).length, fill: '#ef4444' },
  ];

  // Map high risk industries for cohort review
  const industriesData = activeCustomers.reduce((acc: any[], current) => {
    const existing = acc.find(item => item.name === current.industry);
    if (existing) {
      existing.totalSpend += current.monthlySpend;
      if (current.riskCategory === 'High') {
        existing.atRiskSpend += current.monthlySpend;
      }
    } else {
      acc.push({
        name: current.industry,
        totalSpend: current.monthlySpend,
        atRiskSpend: current.riskCategory === 'High' ? current.monthlySpend : 0
      });
    }
    return acc;
  }, []);

  const stats = [
    {
      title: 'Total Active Accounts',
      value: summary.totalCustomers,
      icon: Users,
      desc: 'Active contracts monitored',
      color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10',
    },
    {
      title: 'Avg Churn Risk Index',
      value: `${summary.avgRiskScore}%`,
      icon: AlertTriangle,
      desc: 'Across active segments',
      color: 'text-amber-500 bg-amber-500/10',
    },
    {
      title: 'Monthly Spend at Risk',
      value: `$${summary.revenueAtRisk.toLocaleString()}`,
      icon: DollarSign,
      desc: 'Based on high/medium risk profiles',
      color: 'text-rose-500 bg-rose-500/10',
    },
    {
      title: 'Targeted Retention Rate',
      value: `${summary.retentionRate}%`,
      icon: TrendingUp,
      desc: 'Goal target: 85%',
      color: 'text-emerald-500 bg-emerald-500/10',
    },
  ];

  // If no customers, render a gorgeous Empty State
  if (activeCustomers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 glass-card border-dashed">
        <div className="bg-indigo-500/10 p-4 rounded-full text-indigo-500 mb-6">
          <UploadCloud size={48} className="animate-bounce" />
        </div>
        <h2 className="text-xl font-bold mb-2">No Customer Data Ingested</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
          Get started by uploading a CSV of your customer behavioral metrics to run our churn prediction pipeline.
        </p>
        <Link 
          href="/dashboard/upload"
          className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-indigo-600/10 transition"
        >
          <FileCheck size={16} />
          Upload Customer CSV
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Overview Stat Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.title}</span>
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon size={16} />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-2xl font-bold tracking-tight">{stat.value}</span>
              <p className="text-[10px] text-slate-400 mt-1 font-light">{stat.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Distribution Chart */}
        <div className="lg:col-span-2 glass-card p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-sm font-semibold">Churn Risk Cohorts</h2>
              <p className="text-[10px] text-slate-400 font-light">Number of customers grouped by active risk tier</p>
            </div>
            <span className="text-[10px] text-slate-400 font-medium px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded">Live Feed</span>
          </div>

          <div className="h-64 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.15)" />
                <XAxis dataKey="name" stroke="rgba(156, 163, 175, 0.5)" fontSize={10} tickLine={false} />
                <YAxis stroke="rgba(156, 163, 175, 0.5)" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    borderColor: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '11px'
                  }}
                  cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Bar key={`cell-${index}`} fill={entry.fill} dataKey="count" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Industry At-Risk Breakdown */}
        <div className="glass-card p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold">Revenue Risk by Sector</h2>
            <p className="text-[10px] text-slate-400 font-light mb-6">Aggregate MRR comparing secure vs high risk</p>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {industriesData.map((item: any, i: number) => {
              const riskPercent = item.totalSpend > 0 ? Math.round((item.atRiskSpend / item.totalSpend) * 100) : 0;
              return (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-slate-500 font-light">
                      ${item.atRiskSpend.toLocaleString()} / <span className="font-semibold text-slate-800 dark:text-slate-200">${item.totalSpend.toLocaleString()}</span>
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                    <div 
                      className="bg-rose-500" 
                      style={{ width: `${riskPercent}%` }} 
                      title={`${riskPercent}% revenue at risk`}
                    />
                    <div 
                      className="bg-emerald-500" 
                      style={{ width: `${100 - riskPercent}%` }} 
                      title={`${100 - riskPercent}% revenue secure`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Layout: Top Alerts Grid */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <ShieldAlert className="text-rose-500 animate-pulse" size={16} />
              Critical Account Churn Warning Alerts
            </h2>
            <p className="text-[10px] text-slate-400 font-light">Immediate campaign response recommended for these users</p>
          </div>
          <Link 
            href="/dashboard/customers"
            className="text-xs font-semibold text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-0.5 transition"
          >
            All Accounts
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
                <th className="py-3 px-6">Customer / Company</th>
                <th className="py-3 px-6">Risk Category</th>
                <th className="py-3 px-6">Risk Score</th>
                <th className="py-3 px-6">Monthly Value</th>
                <th className="py-3 px-6">Leading Indicators</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {topRisks.map((customer) => (
                <tr 
                  key={customer.id} 
                  className="hover:bg-slate-50/40 dark:hover:bg-slate-800/20 transition-all"
                >
                  <td className="py-4 px-6 flex items-center gap-3">
                    <img 
                      src={customer.avatar} 
                      alt={customer.name} 
                      className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-800"
                    />
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">{customer.name}</div>
                      <div className="text-[10px] text-slate-500 font-light">{customer.company}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                      customer.riskCategory === 'High' 
                        ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/25' 
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25'
                    }`}>
                      {customer.riskCategory} Risk
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{customer.riskScore}%</span>
                      <div className="w-12 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${customer.riskScore >= 70 ? 'bg-rose-500' : 'bg-amber-500'}`} 
                          style={{ width: `${customer.riskScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium">
                    ${customer.monthlySpend.toLocaleString()}/mo
                  </td>
                  <td className="py-4 px-6 text-[10px] text-slate-500 dark:text-slate-400 max-w-xs truncate">
                    {customer.riskFactors[0] || 'No immediate alert triggers'}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/dashboard/customers/${customer.id}`}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition font-medium"
                      >
                        Inspect
                      </Link>
                      <Link 
                        href={`/dashboard/campaigns?customerId=${customer.id}`}
                        className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium flex items-center gap-1.5 shadow-sm transition border-shine"
                      >
                        <Sparkles size={11} />
                        Run AI Campaign
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
