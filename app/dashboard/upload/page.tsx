'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Play, 
  Trash2,
  HelpCircle,
  Sparkles,
  ClipboardPaste
} from 'lucide-react';
import { useApp } from '@/lib/context';

interface CSVRow {
  name: string;
  email: string;
  company: string;
  industry: string;
  usageScore: number;
  loginFrequency30d: number;
  openTickets: number;
  monthlySpend: number;
  lifetimeValue: number;
  lastActiveDate: string;
}

export default function UploadPage() {
  const router = useRouter();
  const { importCustomers } = useApp();
  
  // Ingestion states
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [rawText, setRawText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [parsedRows, setParsedRows] = useState<CSVRow[]>([]);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sample data to pre-populate / demonstration templates
  const sampleTemplate = `Name,Email,Company,Industry,UsageScore,Logins30d,Tickets,Spend,LTV,LastActive
"Bruce Banner","hulk@avengers.org","Avengers LLC","Healthcare",78,14,2,3000,18000,"2026-06-03"
"Tony Stark","tony@stark.com","Stark Tech","Finance",95,50,0,12000,450000,"2026-06-04"
"Selina Kyle","meow@gotham.cat","CatBurglar Inc","SaaS",32,4,4,800,2400,"2026-05-24"
"Reed Richards","reed@baxter.org","Future Foundation","EdTech",45,8,3,1500,36000,"2026-06-01"`;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const parseCSVData = (text: string) => {
    try {
      const lines = text.split('\n');
      if (lines.length < 2) {
        setValidationErrors(["File is empty or contains no headers"]);
        return;
      }

      const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, '').toLowerCase());
      const requiredHeaders = ['name', 'email', 'company', 'industry', 'usagescore', 'logins30d', 'tickets', 'spend'];
      
      const missing = requiredHeaders.filter(req => !headers.includes(req));
      if (missing.length > 0) {
        setValidationErrors([`Missing required headers: ${missing.join(', ')}`]);
        return;
      }

      const rows: CSVRow[] = [];
      const errors: string[] = [];

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        // Simple CSV cell splitter that respects quotes
        const matches = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || line.split(',');
        const cells = matches.map(c => c.trim().replace(/^["']|["']$/g, ''));

        if (cells.length < headers.length) {
          errors.push(`Row ${i + 1}: Column count mismatch`);
          continue;
        }

        // Map values
        const rowData: any = {};
        headers.forEach((header, index) => {
          rowData[header] = cells[index];
        });

        const parsedRow: CSVRow = {
          name: rowData.name || 'Unknown',
          email: rowData.email || '',
          company: rowData.company || 'Unknown Inc',
          industry: rowData.industry || 'SaaS',
          usageScore: Number(rowData.usagescore) || 50,
          loginFrequency30d: Number(rowData.logins30d) || 10,
          openTickets: Number(rowData.tickets) || 0,
          monthlySpend: Number(rowData.spend) || 100,
          lifetimeValue: Number(rowData.ltv) || (Number(rowData.spend) * 12),
          lastActiveDate: rowData.lastactive || new Date().toISOString().split('T')[0]
        };

        rows.push(parsedRow);
      }

      setParsedRows(rows);
      setValidationErrors(errors);
      if (errors.length === 0) {
        setUploadSuccess(true);
      }
    } catch (err: any) {
      setValidationErrors([`Failed to parse CSV: ${err.message}`]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const fileUploaded = e.dataTransfer.files[0];
      setFile(fileUploaded);
      
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          parseCSVData(event.target.result as string);
        }
      };
      reader.readAsText(fileUploaded);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileUploaded = e.target.files[0];
      setFile(fileUploaded);
      
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          parseCSVData(event.target.result as string);
        }
      };
      reader.readAsText(fileUploaded);
    }
  };

  const handlePasteSubmit = () => {
    if (!rawText.trim()) return;
    parseCSVData(rawText);
  };

  const handleClear = () => {
    setFile(null);
    setRawText('');
    setParsedRows([]);
    setValidationErrors([]);
    setUploadSuccess(false);
  };

  // Run simulated predictive analysis with progress logs
  const triggerPrediction = () => {
    if (parsedRows.length === 0) return;
    setIsProcessing(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Import parsed customer models into Context Database
            importCustomers(parsedRows);
            setIsProcessing(false);
            router.push('/dashboard');
          }, 600);
          return 100;
        }
        return prev + 20;
      });
    }, 200);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Page Title */}
      <div>
        <h2 className="text-sm font-semibold">Customer Ingestion Wizard</h2>
        <p className="text-[10px] text-slate-400 font-light">Upload behavioral parameters to feed predictions and prompt responses</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Drop Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 text-xs">
              <button
                onClick={() => { setActiveTab('upload'); handleClear(); }}
                className={`flex-1 py-3 font-semibold text-center transition ${
                  activeTab === 'upload' 
                    ? 'border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-500/5' 
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                Upload CSV File
              </button>
              <button
                onClick={() => { setActiveTab('paste'); handleClear(); }}
                className={`flex-1 py-3 font-semibold text-center transition ${
                  activeTab === 'paste' 
                    ? 'border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-500/5' 
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                Paste Raw CSV data
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'upload' ? (
                /* CSV File Dropper */
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center cursor-pointer transition-all duration-200 min-h-[220px] ${
                    dragActive 
                      ? 'border-indigo-500 bg-indigo-500/5' 
                      : 'border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="p-4 bg-indigo-500/10 rounded-full text-indigo-500 mb-4">
                    <UploadCloud size={32} />
                  </div>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {file ? file.name : "Drag & drop CSV customer roster"}
                  </span>
                  <p className="text-[10px] text-slate-500 mt-2">
                    {file ? `${(file.size / 1024).toFixed(1)} KB` : "or click browse to upload file"}
                  </p>
                </div>
              ) : (
                /* Pasting CSV TextArea */
                <div className="space-y-4">
                  <textarea
                    value={rawText}
                    onChange={(e) => setRawText(e.target.value)}
                    placeholder={`Paste CSV data here. Format:\n${sampleTemplate}`}
                    className="w-full h-44 p-3 font-mono text-[10px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <button
                    onClick={handlePasteSubmit}
                    disabled={!rawText.trim()}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 transition ml-auto"
                  >
                    <ClipboardPaste size={14} />
                    Parse Text
                  </button>
                </div>
              )}

              {/* Progress Bar under run actions */}
              {isProcessing && (
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-indigo-500 flex items-center gap-1">
                      <Sparkles className="animate-spin" size={14} />
                      Running Churn Predictive Engine...
                    </span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-600 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Validation Status logs */}
              {validationErrors.length > 0 && (
                <div className="mt-6 p-4 rounded-xl bg-rose-500/5 border border-rose-500/10 text-xs text-rose-600 dark:text-rose-400 space-y-2">
                  <div className="font-semibold flex items-center gap-1.5">
                    <AlertCircle size={15} />
                    <span>Upload Validation Failed:</span>
                  </div>
                  <ul className="list-disc pl-5 text-[10px] space-y-1 font-light font-mono">
                    {validationErrors.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Success validation confirmation */}
              {uploadSuccess && !isProcessing && (
                <div className="mt-6 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-xs text-emerald-600 dark:text-emerald-400 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    <span className="font-semibold">{parsedRows.length} customers parsed & validated successfully</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleClear}
                      className="p-1.5 rounded-lg hover:bg-rose-500/10 text-rose-500 transition"
                      title="Clear Upload"
                    >
                      <Trash2 size={15} />
                    </button>
                    <button
                      onClick={triggerPrediction}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center gap-1.5 transition"
                    >
                      <Play size={12} fill="white" />
                      Run Analytics
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Parsed spreadsheet-style data preview sheet */}
          {parsedRows.length > 0 && (
            <div className="glass-card overflow-hidden">
              <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                <h3 className="text-xs font-semibold">Roster Ingest Preview Table</h3>
              </div>
              <div className="overflow-x-auto max-h-64">
                <table className="w-full text-left border-collapse text-[10px]">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 text-slate-500 dark:text-slate-400 font-semibold uppercase">
                      <th className="py-2.5 px-4">Name</th>
                      <th className="py-2.5 px-4">Email</th>
                      <th className="py-2.5 px-4">Company</th>
                      <th className="py-2.5 px-4">Industry</th>
                      <th className="py-2.5 px-4">Usage</th>
                      <th className="py-2.5 px-4">Logins</th>
                      <th className="py-2.5 px-4">Tickets</th>
                      <th className="py-2.5 px-4">Spend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono">
                    {parsedRows.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50/30 dark:hover:bg-slate-850/10">
                        <td className="py-2 px-4 font-sans font-medium text-slate-800 dark:text-slate-200">{row.name}</td>
                        <td className="py-2 px-4 text-slate-500 truncate max-w-[120px]">{row.email}</td>
                        <td className="py-2 px-4 font-sans text-slate-600 dark:text-slate-400">{row.company}</td>
                        <td className="py-2 px-4 font-sans">{row.industry}</td>
                        <td className="py-2 px-4">{row.usageScore}%</td>
                        <td className="py-2 px-4">{row.loginFrequency30d}</td>
                        <td className="py-2 px-4">{row.openTickets}</td>
                        <td className="py-2 px-4">${row.monthlySpend}/mo</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Template Guide */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-4">
              <HelpCircle size={15} />
              CSV Format Specifications
            </h3>
            
            <p className="text-xs text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-4">
              In order for RetentionAI to build risk predictions, files must contain the following header configurations:
            </p>

            <div className="space-y-3 text-[11px]">
              <div className="p-2.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[9px] break-all leading-normal whitespace-pre">
                {sampleTemplate.split('\n')[0]}
              </div>
              
              <div className="space-y-2 font-light">
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Name</span>
                  <span className="text-slate-400">Full client representative name</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">UsageScore</span>
                  <span className="text-slate-400">Numerical percentage (0-100)</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Logins30d</span>
                  <span className="text-slate-400">Integer logins count last month</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Tickets</span>
                  <span className="text-slate-400">Total active support queries</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Spend</span>
                  <span className="text-slate-400">Client billing value (e.g. 1500)</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                const element = document.createElement("a");
                const file = new Blob([sampleTemplate], {type: 'text/plain'});
                element.href = URL.createObjectURL(file);
                element.download = "retention_customers_template.csv";
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
              }}
              className="mt-6 w-full text-center px-4 py-2 rounded-lg border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold transition"
            >
              Download CSV Sample Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
