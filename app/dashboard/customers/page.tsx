'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Filter, 
  Sparkles, 
  ArrowUpRight, 
  Download,
  AlertTriangle,
  RotateCcw,
  Plus
} from 'lucide-react';
import { useApp } from '@/lib/context';

export default function CustomersPage() {
  const { customers } = useApp();
  
  // Search & Filter State
  const [search, setSearch] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedRisk, setSelectedRisk] = useState('All');

  // Extract unique industries for filter dropdown
  const industries = useMemo(() => {
    const list = customers.map(c => c.industry);
    return ['All', ...Array.from(new Set(list))];
  }, [customers]);

  // Filter customers list
  const filteredCustomers = useMemo(() => {
    return customers.filter(customer => {
      const matchesSearch = 
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.company.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase());
      
      const matchesIndustry = selectedIndustry === 'All' || customer.industry === selectedIndustry;
      const matchesRisk = selectedRisk === 'All' || customer.riskCategory === selectedRisk;

      return matchesSearch && matchesIndustry && matchesRisk;
    });
  }, [customers, search, selectedIndustry, selectedRisk]);

  const handleResetFilters = () => {
    setSearch('');
    setSelectedIndustry('All');
    setSelectedRisk('All');
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-sm font-semibold">Active Customers Database</h2>
          <p className="text-[10px] text-slate-400 font-light">Monitor churn indices, behavioral indicators, and active account values</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Link
            href="/dashboard/upload"
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold transition"
          >
            <Plus size={14} />
            Import Accounts
          </Link>
          <button className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold transition">
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Filter Controls Panel */}
      <div className="p-4 glass-card flex flex-col md:flex-row items-center gap-4 justify-between">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, company, or domain..."
            className="w-full text-xs pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Filter size={14} />
            <span>Filters:</span>
          </div>

          {/* Industry dropdown */}
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none"
          >
            <option value="All">All Industries</option>
            {industries.filter(ind => ind !== 'All').map(ind => (
              <option key={ind} value={ind}>{ind}</option>
            ))}
          </select>

          {/* Risk Level dropdown */}
          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value)}
            className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none"
          >
            <option value="All">All Risk Tiers</option>
            <option value="High">High Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="Low">Low Risk</option>
          </select>

          {/* Reset button if filter state is active */}
          {(search !== '' || selectedIndustry !== 'All' || selectedRisk !== 'All') && (
            <button
              onClick={handleResetFilters}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Reset Filters"
            >
              <RotateCcw size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Empty State when filters yield no results */}
      {filteredCustomers.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 glass-card text-center min-h-[300px]">
          <AlertTriangle className="text-amber-500 mb-4 animate-bounce" size={32} />
          <h3 className="font-bold text-sm mb-1">No Accounts Matched Filters</h3>
          <p className="text-[11px] text-slate-400 max-w-xs mb-4">No records matched your search query or segment parameters. Try modifying your criteria.</p>
          <button
            onClick={handleResetFilters}
            className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        /* Customers Data Table */
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
                  <th className="py-3 px-6">Company & Lead</th>
                  <th className="py-3 px-6">Industry</th>
                  <th className="py-3 px-6">Churn Risk score</th>
                  <th className="py-3 px-6">Usage Score</th>
                  <th className="py-3 px-6">Monthly MRR</th>
                  <th className="py-3 px-6">Last active</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredCustomers.map((customer) => (
                  <tr 
                    key={customer.id} 
                    className="hover:bg-slate-50/40 dark:hover:bg-slate-800/20 transition"
                  >
                    <td className="py-3.5 px-6 flex items-center gap-3">
                      <img 
                        src={customer.avatar} 
                        alt={customer.name} 
                        className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-800"
                      />
                      <div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200">{customer.company}</div>
                        <div className="text-[10px] text-slate-500 font-light">{customer.name} • {customer.email}</div>
                      </div>
                    </td>
                    <td className="py-3.5 px-6 font-medium text-slate-600 dark:text-slate-400">
                      {customer.industry}
                    </td>
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          customer.riskCategory === 'High' 
                            ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20' 
                            : customer.riskCategory === 'Medium' 
                            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {customer.riskScore}%
                        </span>
                        <div className="w-10 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden hidden sm:block">
                          <div 
                            className={`h-full ${
                              customer.riskCategory === 'High' ? 'bg-rose-500' : customer.riskCategory === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'
                            }`} 
                            style={{ width: `${customer.riskScore}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-6 font-semibold">
                      {customer.usageScore}%
                    </td>
                    <td className="py-3.5 px-6 font-semibold">
                      ${customer.monthlySpend.toLocaleString()}/mo
                    </td>
                    <td className="py-3.5 px-6 text-slate-500 dark:text-slate-400 font-light">
                      {customer.lastActiveDate}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          href={`/dashboard/customers/${customer.id}`}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition font-medium"
                        >
                          Details
                        </Link>
                        <Link 
                          href={`/dashboard/campaigns?customerId=${customer.id}`}
                          className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium flex items-center gap-1.5 shadow-sm transition border-shine"
                        >
                          <Sparkles size={11} />
                          Retain
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
