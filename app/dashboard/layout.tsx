'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/shared/sidebar';
import Topbar from '@/components/shared/topbar';
import { X } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const toggleMobileSidebar = () => {
    setMobileSidebarOpen(!mobileSidebarOpen);
  };

  const closeMobileSidebar = () => {
    setMobileSidebarOpen(false);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-[#030712]">
      {/* Sidebar - Desktop */}
      <div className="hidden md:block h-full flex-shrink-0">
        <Sidebar />
      </div>

      {/* Sidebar - Mobile Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={closeMobileSidebar}
          />
          
          {/* Sidebar Panel */}
          <div className="relative flex w-full max-w-xs flex-1 flex-col bg-white dark:bg-slate-900 focus:outline-none animate-slide-in-right">
            {/* Close Button overlay */}
            <div className="absolute right-4 top-4 z-50">
              <button
                onClick={closeMobileSidebar}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>
            <Sidebar onCloseMobile={closeMobileSidebar} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 h-full min-w-0 overflow-hidden">
        <Topbar onToggleMobileSidebar={toggleMobileSidebar} />
        
        <main className="flex-1 overflow-y-auto radial-grid relative">
          {/* Glowing Ambient Background Circles for glassmorphism pop */}
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] glow-backdrop-indigo rounded-full pointer-events-none -z-10 animate-pulse-slow"></div>
          <div className="absolute bottom-0 left-10 w-[400px] h-[400px] glow-backdrop-cyan rounded-full pointer-events-none -z-10 animate-pulse-slow"></div>
          
          <div className="container mx-auto p-4 sm:p-6 md:p-8 max-w-7xl animate-fade-in-up">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
