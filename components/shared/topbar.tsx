'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { 
  Sun, 
  Moon, 
  Search, 
  Menu, 
  Bell, 
  ChevronDown, 
  LogOut, 
  Building,
  User
} from 'lucide-react';
import { useApp } from '@/lib/context';

interface TopbarProps {
  onToggleMobileSidebar: () => void;
}

export default function Topbar({ onToggleMobileSidebar }: TopbarProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useApp();
  const [showOrgDropdown, setShowOrgDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Map path to friendly display title
  const getPageTitle = () => {
    if (!pathname) return 'Dashboard';
    if (pathname === '/dashboard') return 'Dashboard Overview';
    if (pathname.startsWith('/dashboard/customers')) {
      if (pathname.includes('/cust-')) return 'Customer Deep-Dive';
      return 'Customers Registry';
    }
    if (pathname.startsWith('/dashboard/campaigns')) return 'AI Campaign Builder';
    if (pathname.startsWith('/dashboard/upload')) return 'Ingest Data stream';
    if (pathname.startsWith('/dashboard/analytics')) return 'Predictive Analytics';
    if (pathname.startsWith('/dashboard/settings')) return 'System Settings';
    return 'RetentionAI';
  };

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md flex items-center justify-between px-6 z-30">
      {/* Left side: Hamburger (mobile) & Title */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleMobileSidebar}
          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 md:hidden transition"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-100">
          {getPageTitle()}
        </h1>
      </div>

      {/* Right side: Search, Theme, Profile, Organization */}
      <div className="flex items-center gap-3">
        {/* Search Input (desktop) */}
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search accounts, factors..."
            className="w-full text-xs pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? <Sun size={18} className="text-yellow-500" /> : <Moon size={18} />}
        </button>

        {/* Notifications (Mock) */}
        <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900"></span>
        </button>

        {/* Org Switcher (Stripe style) */}
        <div className="relative">
          <button
            onClick={() => {
              setShowOrgDropdown(!showOrgDropdown);
              setShowProfileDropdown(false);
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <Building size={14} className="text-indigo-500" />
            <span className="hidden sm:inline">Acme Corp</span>
            <ChevronDown size={12} className="text-slate-400" />
          </button>
          
          {showOrgDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl py-1 z-50 text-xs animate-fade-in-up">
              <div className="px-3 py-1.5 text-slate-400 font-semibold border-b border-slate-100 dark:border-slate-800">Organizations</div>
              <button className="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium bg-slate-50 dark:bg-slate-800/30">
                Acme Corporation
              </button>
              <button className="w-full text-left px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                Globex Industries
              </button>
              <button className="w-full text-left px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                Hooli Corp
              </button>
            </div>
          )}
        </div>

        {/* Divider */}
        <span className="h-6 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block"></span>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileDropdown(!showProfileDropdown);
              setShowOrgDropdown(false);
            }}
            className="flex items-center gap-2 focus:outline-none"
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80"
              alt="User profile"
              className="h-8 w-8 rounded-lg object-cover ring-2 ring-indigo-500/20"
            />
          </button>

          {showProfileDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl py-1 z-50 text-xs animate-fade-in-up">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="font-semibold text-slate-800 dark:text-slate-200">Jane Smith</p>
                <p className="text-[10px] text-slate-400 truncate">jane.smith@acme-corp.com</p>
              </div>
              <button className="w-full text-left px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center gap-2">
                <User size={13} />
                My Profile
              </button>
              <button className="w-full text-left px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 text-rose-500 hover:text-rose-600 dark:hover:text-rose-400">
                <LogOut size={13} />
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
