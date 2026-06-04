'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Send, 
  UploadCloud, 
  BarChart3, 
  Settings, 
  ShieldAlert, 
  Activity
} from 'lucide-react';
import { useApp } from '@/lib/context';

interface SidebarProps {
  onCloseMobile?: () => void;
}

export default function Sidebar({ onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const { customers } = useApp();

  // Find count of High-risk active customers to show in the badge
  const highRiskCount = customers.filter(c => c.status === 'Active' && c.riskCategory === 'High').length;

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Customers', href: '/dashboard/customers', icon: Users },
    { name: 'Campaigns', href: '/dashboard/campaigns', icon: Send },
    { name: 'Upload Data', href: '/dashboard/upload', icon: UploadCloud },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 h-full flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-200 dark:border-slate-800">
        <div className="bg-gradient-to-tr from-indigo-500 to-cyan-500 p-2 rounded-lg text-white shadow-md shadow-indigo-500/20">
          <Activity size={18} className="animate-pulse" />
        </div>
        <span className="font-bold text-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
          RetentionAI
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onCloseMobile}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-l-2 border-indigo-500 pl-2.5'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} className={`transition-transform duration-200 group-hover:scale-110 ${
                  isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white'
                }`} />
                <span>{item.name}</span>
              </div>

              {/* Show alerts count next to Customers link */}
              {item.name === 'Customers' && highRiskCount > 0 && (
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/15 text-rose-600 dark:text-rose-400 animate-bounce">
                  <ShieldAlert size={10} />
                  {highRiskCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile info / Quick Stats */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20">
        <div className="p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/10 text-center">
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Gemini Engine Status</div>
          <div className="mt-1 text-[10px] text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Online & Optimized</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
