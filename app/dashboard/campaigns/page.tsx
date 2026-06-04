'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  Sparkles, 
  Send, 
  User, 
  Percent, 
  FileText, 
  CheckCircle, 
  Mail, 
  AlertTriangle,
  History,
  Eye,
  MousePointerClick,
  Share2
} from 'lucide-react';
import { useApp } from '@/lib/context';
import { Campaign } from '@/lib/types';

// Wrap the main builder component in Suspense since it uses searchParams
function CampaignBuilderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { customers, campaigns, createCampaign, updateCampaignStatus, triggerAISimulation } = useApp();

  // Selected customer state
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  
  // Campaign configurations
  const [offer, setOffer] = useState('20% off for 3 months');
  const [campaignType, setCampaignType] = useState<'Email' | 'Discount' | 'Tutorial' | 'Feedback Call'>('Email');
  const [campaignName, setCampaignName] = useState('');

  // AI Generated output
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [generatedCampId, setGeneratedCampId] = useState<string | null>(null);

  // Load customer from query parameter
  useEffect(() => {
    const customerIdParam = searchParams?.get('customerId');
    if (customerIdParam && customers.some(c => c.id === customerIdParam)) {
      setSelectedCustomerId(customerIdParam);
    } else if (customers.length > 0) {
      setSelectedCustomerId(customers[0].id);
    }
  }, [searchParams, customers]);

  // Set default campaign name when customer changes
  useEffect(() => {
    const customer = customers.find(c => c.id === selectedCustomerId);
    if (customer) {
      setCampaignName(`${customer.name.split(' ')[0]} - Churn Mitigation Plan`);
    }
  }, [selectedCustomerId, customers]);

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);

  // Run simulated Gemini generation
  const handleAIGenerate = async () => {
    if (!selectedCustomerId) return;
    setIsGenerating(true);
    setSubject('');
    setBody('');
    
    try {
      const result = await triggerAISimulation(selectedCustomerId, offer, campaignType);
      setSubject(result.subject);
      setBody(result.body);
      
      // Save campaign initially as a Draft
      const draft = createCampaign({
        customerId: selectedCustomerId,
        customerName: selectedCustomer?.name || '',
        name: campaignName || 'Personalized AI Retention Offer',
        type: campaignType,
        status: 'Draft',
        subject: result.subject,
        body: result.body,
        discountOffer: offer
      });
      
      setGeneratedCampId(draft.id);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Run simulated email dispatch
  const handleDeployCampaign = () => {
    if (!generatedCampId) return;
    setIsSending(true);
    
    setTimeout(() => {
      updateCampaignStatus(generatedCampId, 'Sent');
      setIsSending(false);
      setGeneratedCampId(null);
      setSubject('');
      setBody('');
      setSelectedCustomerId('');
      // Toast notification redirect
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Columns: Generator controls */}
      <div className="lg:col-span-2 space-y-6">
        <div className="glass-card p-6">
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-1.5">
            <Sparkles className="text-indigo-500 animate-pulse" size={15} />
            AI Mitigation Engine
          </h2>

          <div className="space-y-4 text-xs">
            {/* Customer selector */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <User size={13} /> Target Account
                </label>
                <select
                  value={selectedCustomerId}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none"
                >
                  <option value="" disabled>Select at-risk account...</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.company} ({c.name} - Churn risk {c.riskScore}%)
                    </option>
                  ))}
                </select>
              </div>

              {/* Campaign Type */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <Percent size={13} /> Action Offer
                </label>
                <select
                  value={offer}
                  onChange={(e) => setOffer(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none"
                >
                  <option value="15% off for 3 months">15% discount for 3 months</option>
                  <option value="20% off for 3 months">20% discount for 3 months</option>
                  <option value="One month free subscription">1 month credit subscription</option>
                  <option value="Free 1-on-1 Consultation call">Free 1-on-1 Consultation call</option>
                  <option value="Custom Engineering audit integration">Custom Engineering integration</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Target Channel */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <Mail size={13} /> Communication Channel
                </label>
                <div className="flex gap-2">
                  {(['Email', 'Discount', 'Tutorial', 'Feedback Call'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setCampaignType(type)}
                      className={`flex-1 py-2 text-center rounded-lg border text-[10px] font-semibold transition ${
                        campaignType === type
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                          : 'border-slate-200 dark:border-slate-800 bg-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Campaign Label Name */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <FileText size={13} /> Campaign Label Name
                </label>
                <input
                  type="text"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  placeholder="e.g. Acme Corp Churn Mitigation"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none"
                />
              </div>
            </div>

            {/* Target warning banner */}
            {selectedCustomer && selectedCustomer.riskFactors.length > 0 && (
              <div className="p-3 rounded-lg bg-rose-500/5 border border-rose-500/10 text-[10px] text-rose-600 dark:text-rose-400 space-y-1">
                <div className="font-semibold flex items-center gap-1">
                  <AlertTriangle size={12} />
                  <span>Detected Account Churn Factors:</span>
                </div>
                <ul className="list-disc pl-4 font-light">
                  {selectedCustomer.riskFactors.map((factor, idx) => (
                    <li key={idx}>{factor}</li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={handleAIGenerate}
              disabled={!selectedCustomerId || isGenerating}
              className="mt-6 w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 transition border-shine"
            >
              {isGenerating ? (
                <>
                  <Sparkles size={14} className="animate-spin text-white" />
                  <span>Generating Custom Gemini Draft...</span>
                </>
              ) : (
                <>
                  <Sparkles size={14} />
                  <span>Generate Personalized Campaign Draft</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Gemini Output Preview Card */}
        {(subject || isGenerating) && (
          <div className="glass-card overflow-hidden animate-fade-in-up">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-indigo-500" />
                <span className="text-xs font-semibold">Gemini Generative Campaign Output</span>
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider px-2 py-0.5 border border-slate-200 dark:border-slate-800 rounded bg-white dark:bg-slate-950">Draft Mode</span>
            </div>

            <div className="p-6 space-y-4 text-xs font-mono">
              {isGenerating ? (
                <div className="space-y-3 py-6">
                  <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
                  <div className="h-20 w-full bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
                  <div className="h-10 w-2/3 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
                </div>
              ) : (
                <>
                  <div className="space-y-1.5 font-sans">
                    <label className="text-[10px] font-semibold text-slate-400">Subject Line</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5 font-sans">
                    <label className="text-[10px] font-semibold text-slate-400">Message Body</label>
                    <textarea
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      className="w-full h-52 p-3 font-mono text-[10px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 leading-relaxed focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-between items-center pt-2 font-sans">
                    <span className="text-[9px] text-slate-500 flex items-center gap-1">
                      <CheckCircle size={12} className="text-emerald-500" />
                      Auto-Optimized with Risk Metrics
                    </span>
                    
                    <button
                      onClick={handleDeployCampaign}
                      disabled={isSending}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold flex items-center gap-1.5 transition border-shine shadow-md shadow-emerald-600/10"
                    >
                      {isSending ? (
                        <>
                          <Send size={13} className="animate-bounce" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={13} />
                          <span>Deploy Campaign</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Historical Campaigns Logs */}
      <div className="lg:col-span-1 space-y-6">
        <div className="glass-card p-6 flex flex-col h-full">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-6">
            <History size={15} />
            Retention Campaigns Dispatch Log
          </h3>

          <div className="space-y-4 flex-1 overflow-y-auto max-h-[500px] pr-1">
            {campaigns.map((camp) => (
              <div 
                key={camp.id} 
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 space-y-2.5 transition hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[140px]">
                      {camp.name}
                    </h4>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      {camp.customerName ? `Target: ${camp.customerName}` : `Cohort: ${camp.targetCohort}`}
                    </p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                    camp.status === 'Sent' 
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                      : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                  }`}>
                    {camp.status}
                  </span>
                </div>

                <div className="flex justify-between text-[9px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/80 pt-2">
                  <span>Type: {camp.type}</span>
                  <span className="font-semibold text-indigo-500">{camp.discountOffer}</span>
                </div>

                {camp.status === 'Sent' && camp.stats && (
                  <div className="grid grid-cols-4 gap-1 text-center bg-slate-50 dark:bg-slate-950/40 p-1.5 rounded-lg border border-slate-100 dark:border-slate-900 text-[8px] font-mono">
                    <div>
                      <div className="text-slate-400">Sent</div>
                      <div className="font-bold text-slate-800 dark:text-white mt-0.5">{camp.stats.sent}</div>
                    </div>
                    <div>
                      <div className="text-slate-400 flex items-center justify-center gap-0.5"><Eye size={7} /> Open</div>
                      <div className="font-bold text-indigo-500 mt-0.5">
                        {Math.round((camp.stats.opened / camp.stats.sent) * 100)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400 flex items-center justify-center gap-0.5"><MousePointerClick size={7} /> Click</div>
                      <div className="font-bold text-cyan-500 mt-0.5">
                        {Math.round((camp.stats.clicked / camp.stats.sent) * 100)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400 flex items-center justify-center gap-0.5"><Share2 size={7} /> Saved</div>
                      <div className="font-bold text-emerald-500 mt-0.5">
                        {Math.round((camp.stats.converted / camp.stats.sent) * 100)}%
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CampaignsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[50vh] text-xs font-semibold text-slate-500 dark:text-slate-400">
        Loading Campaign Interface...
      </div>
    }>
      <CampaignBuilderContent />
    </Suspense>
  );
}
