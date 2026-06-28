'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Brain, TrendingUp, AlertTriangle, TrendingDown, 
  CheckCircle, XCircle, Printer, Clock, ArrowRight, 
  Database, Sparkles, Cpu, ShieldAlert, DollarSign, 
  Activity, Check, RotateCcw, AlertCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  Tooltip, BarChart, Bar, Legend, CartesianGrid 
} from 'recharts';
import confetti from 'canvas-confetti';
import { CompanyResearchResult } from '@/lib/mock-data';

// Demo search terms
const POPULAR_COMPANIES = [
  { name: 'NVIDIA', ticker: 'NVDA' },
  { name: 'Zomato', ticker: 'ZOMATO' },
  { name: 'Tesla', ticker: 'TSLA' },
  { name: 'Reliance Industries', ticker: 'RELIANCE' },
  { name: 'Apple', ticker: 'AAPL' },
  { name: 'Tata Motors', ticker: 'TATAMOTORS' }
];

// Simulated logs for the terminal thinking state
const SIMULATED_LOGS = [
  'Initializing multi-agent research session...',
  'Connecting to Tavily search index agents...',
  'Querying web indices for financial statements & YoY growth...',
  'Scraping current market cap, valuation ratios, and margins...',
  'Retrieving recent news headlines, press releases, and forums...',
  'Running sentiment analysis models on news corpus...',
  'Extracting Strengths, Weaknesses, Opportunities, and Threats (SWOT)...',
  'Executing Investment Committee neural decision network...',
  'Compiling risk matrices and drafting long-term mitigations...',
  'Synthesizing final thesis and calculating decision confidence...',
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'live' | 'mock'>('mock');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [currentLogs, setCurrentLogs] = useState<string[]>([]);
  const [result, setResult] = useState<CompanyResearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<CompanyResearchResult[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'swot' | 'financials' | 'thesis'>('overview');
  
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Setup client mount check to avoid hydration issues with Recharts
  useEffect(() => {
    setIsMounted(true);
    // Load search history from local storage
    const saved = localStorage.getItem('aura_research_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse history:', e);
      }
    }
  }, []);

  // Scroll to bottom of terminal logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentLogs, loading]);

  // Loading animation step timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      setLoadingStep(0);
      setCurrentLogs([SIMULATED_LOGS[0]]);
      
      interval = setInterval(() => {
        setLoadingStep((prev) => {
          const next = prev + 1;
          if (next < SIMULATED_LOGS.length) {
            setCurrentLogs((logs) => [...logs, SIMULATED_LOGS[next]]);
            return next;
          }
          return prev;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          companyName: searchQuery,
          mode: mode
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to complete research.');
      }

      setResult(data);
      
      // Save to history
      setHistory((prevHistory) => {
        const filtered = prevHistory.filter(
          (h) => h.companyName.toLowerCase() !== data.companyName.toLowerCase()
        );
        const updated = [data, ...filtered].slice(0, 10);
        localStorage.setItem('aura_research_history', JSON.stringify(updated));
        return updated;
      });

      // Fire confetti if result is INVEST!
      if (data.recommendation === 'INVEST') {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.85 },
          colors: ['#10b981', '#34d399', '#60a5fa', '#8b5cf6']
        });
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handlePresetClick = (name: string) => {
    setQuery(name);
    handleSearch(name);
  };

  const loadFromHistory = (item: CompanyResearchResult) => {
    setResult(item);
    setQuery(item.companyName);
    setError(null);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('aura_research_history');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden bg-grid-pattern">
      {/* Ambient backgrounds */}
      <div className="ambient-orb top-[-100px] left-[-100px]"></div>
      <div className="ambient-orb bottom-[-150px] right-[-100px] bg-emerald-500/5"></div>

      {/* Header Bar */}
      <header className="no-print border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-indigo-600 to-violet-500 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-heading bg-gradient-to-r from-slate-50 via-slate-100 to-indigo-300 bg-clip-text text-transparent">
              AURA DECISION
            </h1>
            <p className="text-xs text-slate-500">Autonomous VC Research Engine</p>
          </div>
        </div>

        {/* Top Search bar when report is loaded */}
        {(result || error) && !loading && (
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
                placeholder="Research another company..."
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-600"
              />
              <Search className="w-4 h-4 text-slate-600 absolute left-3 top-3" />
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs">
            <button
              onClick={() => setMode('mock')}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                mode === 'mock' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Database className="w-3.5 h-3.5 inline mr-1" />
              Demo (Mock)
            </button>
            <button
              onClick={() => setMode('live')}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                mode === 'live' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 inline mr-1" />
              Live AI
            </button>
          </div>

          {(result) && (
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-300 font-medium transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              Export
            </button>
          )}
        </div>
      </header>

      {/* Main Workspace Grid */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left History Sidebar (Hidden on Print and Landing Hero) */}
        {history.length > 0 && !loading && (
          <aside className="no-print w-72 border-r border-slate-900 bg-slate-950/40 backdrop-blur-sm p-4 hidden md:flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" /> Research Ledger
              </span>
              <button
                onClick={clearHistory}
                className="text-[10px] text-slate-600 hover:text-rose-400 transition-colors uppercase tracking-wider"
              >
                Clear All
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {history.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => loadFromHistory(item)}
                  className={`w-full text-left p-3 rounded-lg border transition-all duration-200 flex flex-col gap-1.5 ${
                    result?.companyName === item.companyName
                      ? 'bg-indigo-950/20 border-indigo-500/50 shadow-md shadow-indigo-500/5'
                      : 'bg-slate-950/50 border-slate-900 hover:border-slate-800 hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-200 truncate pr-2">
                      {item.companyName}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                      item.recommendation === 'INVEST' 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : 'bg-rose-500/10 text-rose-400'
                    }`}>
                      {item.ticker}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="truncate max-w-[120px]">{item.sector}</span>
                    <span className="flex items-center gap-1">
                      {item.recommendation === 'INVEST' ? (
                        <CheckCircle className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <XCircle className="w-3 h-3 text-rose-400" />
                      )}
                      {item.confidenceScore}%
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        )}

        {/* Center Canvas */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col">
          
          {/* Landing State Hero Form */}
          {!result && !loading && !error && (
            <div className="my-auto max-w-2xl mx-auto w-full text-center space-y-8 py-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-xs text-indigo-300">
                  <Cpu className="w-3.5 h-3.5 animate-pulse" />
                  Next-Gen Investment Committee Agent
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold font-heading tracking-tight leading-tight text-white">
                  Quantify Value. <br />
                  <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
                    Decide with High Conviction.
                  </span>
                </h2>
                <p className="text-base text-slate-400 max-w-lg mx-auto">
                  Aura conducts deep autonomous market research, analyzes financials, evaluates SWOT factors, and drafts a comprehensive investment report.
                </p>
              </div>

              {/* Main Search Bar */}
              <div className="bg-slate-900/60 backdrop-blur-md p-2 border border-slate-800 rounded-xl shadow-xl flex items-center gap-2">
                <div className="flex-1 relative flex items-center">
                  <Search className="w-5 h-5 text-slate-500 absolute left-4" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
                    placeholder="Enter company name (e.g. Nvidia, Zomato, Reliance)..."
                    className="w-full bg-transparent border-0 text-slate-100 py-3 pl-12 pr-4 text-base focus:outline-none focus:ring-0 placeholder:text-slate-500"
                  />
                </div>
                <button
                  onClick={() => handleSearch(query)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-3 rounded-lg shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-[0.98] transition-all flex items-center gap-2"
                >
                  Analyze <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Popular recommendations */}
              <div className="space-y-3">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Test-drive suggested assets
                </span>
                <div className="flex flex-wrap justify-center gap-2">
                  {POPULAR_COMPANIES.map((company, index) => (
                    <button
                      key={index}
                      onClick={() => handlePresetClick(company.name)}
                      className="bg-slate-950 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 text-slate-300 hover:text-slate-100 text-xs px-3.5 py-2 rounded-full transition-all"
                    >
                      {company.name} <span className="text-[10px] text-slate-500 ml-1">({company.ticker})</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Terminal Loading Screen */}
          {loading && (
            <div className="my-auto max-w-2xl mx-auto w-full">
              <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/80 shadow-2xl flex flex-col max-h-[500px]">
                {/* Terminal Header */}
                <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  </div>
                  <span className="text-xs font-mono text-indigo-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 animate-pulse" /> Agent Pipeline
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">mode: {mode}</span>
                </div>
                {/* Terminal Body */}
                <div className="p-5 font-mono text-sm text-slate-300 space-y-3 overflow-y-auto flex-1 min-h-[300px]">
                  <div className="text-slate-500">
                    $ aura-agent --company &quot;{query}&quot; --mode {mode}
                  </div>
                  {currentLogs.map((log, index) => (
                    <div key={index} className="flex items-start gap-2.5 animate-fadeIn">
                      <span className="text-emerald-400 font-bold shrink-0">✓</span>
                      <span>{log}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-1.5 text-indigo-400">
                    <span className="shrink-0">&gt;</span>
                    <span className="font-semibold">Synthesizing research nodes...</span>
                    <span className="terminal-cursor"></span>
                  </div>
                  <div ref={terminalEndRef}></div>
                </div>
              </div>
              <p className="text-center text-xs text-slate-500 mt-4 animate-pulse">
                {mode === 'live' 
                  ? 'Accessing live market index pools. This can take up to 15 seconds...' 
                  : 'Bootstrapping simulation databases. Almost ready...'}
              </p>
            </div>
          )}

          {/* Error Display */}
          {error && !loading && (
            <div className="my-auto max-w-lg mx-auto w-full bg-rose-950/20 border border-rose-900/60 p-6 rounded-xl shadow-lg flex flex-col items-center gap-4 text-center">
              <AlertCircle className="w-12 h-12 text-rose-500" />
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-200">Analysis Failed</h3>
                <p className="text-sm text-slate-400">{error}</p>
              </div>
              {mode === 'live' && (
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-500 max-w-sm">
                  Please verify your <code className="text-indigo-400">GEMINI_API_KEY</code> and <code className="text-indigo-400">TAVILY_API_KEY</code> are correctly configured in <code className="text-slate-300">.env.local</code>.
                </div>
              )}
              <div className="flex gap-3">
                <button
                  onClick={() => handleSearch(query)}
                  className="bg-rose-900/40 hover:bg-rose-900/60 border border-rose-800 text-rose-200 font-medium px-4 py-2 rounded-lg text-sm transition-all flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" /> Retry
                </button>
                <button
                  onClick={() => {
                    setError(null);
                    setResult(null);
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium px-4 py-2 rounded-lg text-sm transition-all"
                >
                  Go Back
                </button>
              </div>
            </div>
          )}

          {/* Research Dashboard Report */}
          {result && !loading && !error && (
            <div className="space-y-8 flex-1">
              
              {/* Verdict Header Block */}
              <div className={`glass-card p-6 md:p-8 rounded-xl border relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 ${
                result.recommendation === 'INVEST' ? 'glow-emerald' : 'glow-rose'
              }`}>
                {/* Decision Background Overlay */}
                <div className={`absolute top-0 right-0 w-80 h-full opacity-10 pointer-events-none skew-x-12 translate-x-10 ${
                  result.recommendation === 'INVEST' 
                    ? 'bg-gradient-to-l from-emerald-500 to-transparent' 
                    : 'bg-gradient-to-l from-rose-500 to-transparent'
                }`}></div>

                <div className="space-y-4 md:max-w-2xl relative z-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-2xl font-bold font-heading text-white">
                      {result.companyName}
                    </span>
                    <span className="text-sm font-mono font-bold bg-slate-900 border border-slate-800 px-2 py-1 rounded text-indigo-400">
                      {result.ticker}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-slate-900 text-slate-400 border border-slate-800 font-medium">
                      {result.sector}
                    </span>
                  </div>
                  
                  <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                    {result.summary}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Database className="w-3.5 h-3.5" /> Source: {mode === 'live' ? 'Live Web Feeds' : 'Internal Ledger'}
                    </span>
                    <span>•</span>
                    <span>Generated on {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                </div>

                {/* Final Recommendation Seal */}
                <div className="flex flex-col items-center justify-center shrink-0 w-full md:w-auto relative z-10 px-6 py-4 rounded-xl bg-slate-950/40 border border-slate-800/40 min-w-[200px]">
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1">
                    Investment Decision
                  </span>
                  
                  <div className="flex items-center gap-2">
                    {result.recommendation === 'INVEST' ? (
                      <div className="flex items-center gap-1.5 font-heading text-3xl font-extrabold text-emerald-400 tracking-wider">
                        <CheckCircle className="w-8 h-8 text-emerald-400 animate-bounce" /> INVEST
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 font-heading text-3xl font-extrabold text-rose-400 tracking-wider">
                        <XCircle className="w-8 h-8 text-rose-400 animate-pulse" /> PASS
                      </div>
                    )}
                  </div>

                  {/* Confidence Circle Indicator */}
                  <div className="mt-3 flex items-center gap-2">
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      {/* Simple Circular SVG progress */}
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-slate-800"
                          strokeWidth="3.5"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                          className={result.recommendation === 'INVEST' ? 'text-emerald-500' : 'text-rose-500'}
                          strokeWidth="3.5"
                          strokeDasharray={`${result.confidenceScore}, 100`}
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <span className="absolute font-mono font-bold text-xs text-white">
                        {result.confidenceScore}%
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">
                      Committee Confidence
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="no-print border-b border-slate-900 flex flex-wrap gap-1">
                {(['overview', 'swot', 'financials', 'thesis'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 py-3 border-b-2 font-medium text-sm transition-all capitalize ${
                      activeTab === tab
                        ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5'
                        : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
                    }`}
                  >
                    {tab === 'swot' ? 'SWOT Profile' : tab === 'thesis' ? 'Thesis & Risks' : tab}
                  </button>
                ))}
              </div>

              {/* TAB CONTENT */}
              <div className="space-y-6">
                
                {/* 1. OVERVIEW TAB */}
                {activeTab === 'overview' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Key Metrics Grid */}
                    <div className="lg:col-span-2 space-y-6">
                      <div className="glass-card p-6 rounded-xl border border-slate-900">
                        <h3 className="text-base font-bold font-heading text-slate-200 mb-4 flex items-center gap-2">
                          <DollarSign className="w-5 h-5 text-indigo-400" /> Key Valuation & Financial Metrics
                        </h3>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-900">
                            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Market Capitalization</span>
                            <span className="text-lg font-bold text-slate-100 font-mono mt-1 block">{result.financialMetrics.marketCap}</span>
                          </div>
                          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-900">
                            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">P/E Ratio</span>
                            <span className="text-lg font-bold text-slate-100 font-mono mt-1 block">{result.financialMetrics.peRatio}</span>
                          </div>
                          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-900">
                            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Revenue Growth (YoY)</span>
                            <span className="text-lg font-bold text-emerald-400 font-mono mt-1 block">{result.financialMetrics.revenueGrowthYoY}</span>
                          </div>
                          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-900">
                            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Gross Margin</span>
                            <span className="text-lg font-bold text-slate-100 font-mono mt-1 block">{result.financialMetrics.grossMargin}</span>
                          </div>
                          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-900">
                            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Net Margin</span>
                            <span className="text-lg font-bold text-slate-100 font-mono mt-1 block">{result.financialMetrics.netMargin}</span>
                          </div>
                          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-900">
                            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Debt to Equity</span>
                            <span className="text-lg font-bold text-slate-100 font-mono mt-1 block">{result.financialMetrics.debtToEquity}</span>
                          </div>
                        </div>
                      </div>

                      {/* Summary Verdict Details */}
                      <div className="glass-card p-6 rounded-xl border border-slate-900">
                        <h3 className="text-base font-bold font-heading text-slate-200 mb-3 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-indigo-400" /> Executive Valuation Commentary
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {result.investmentThesis.valuationCommentary}
                        </p>
                        <div className="mt-4 p-4 rounded-lg bg-slate-950 border border-slate-900 border-l-4 border-l-indigo-500 text-sm text-slate-400">
                          {result.investmentThesis.finalVerdictDetails}
                        </div>
                      </div>
                    </div>

                    {/* Sentiment Analysis Gauge */}
                    <div className="glass-card p-6 rounded-xl border border-slate-900 flex flex-col">
                      <h3 className="text-base font-bold font-heading text-slate-200 mb-4 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-indigo-400" /> Market Sentiment Index
                      </h3>

                      <div className="flex-1 flex flex-col justify-center items-center py-4">
                        {/* Circular Sentiment Meter */}
                        <div className="relative w-36 h-36 flex flex-col justify-center items-center">
                          <div className="absolute inset-0 rounded-full border-[8px] border-slate-900"></div>
                          
                          {/* Colored overlay matching score */}
                          <div className="text-center">
                            <span className={`text-4xl font-extrabold font-heading ${
                              result.sentiment.score > 10 
                                ? 'text-emerald-400' 
                                : result.sentiment.score < -10 
                                ? 'text-rose-400' 
                                : 'text-amber-400'
                            }`}>
                              {result.sentiment.score > 0 ? '+' : ''}{result.sentiment.score}
                            </span>
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest block mt-0.5">Score</span>
                          </div>
                        </div>

                        {/* Sentiment Bars */}
                        <div className="w-full mt-6 space-y-2">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-emerald-400">Bullish ({result.sentiment.bullishPercent}%)</span>
                            <span className="text-rose-400">Bearish ({result.sentiment.bearishPercent}%)</span>
                          </div>
                          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden flex">
                            <div className="bg-emerald-500 h-full" style={{ width: `${result.sentiment.bullishPercent}%` }}></div>
                            <div className="bg-slate-700 h-full" style={{ width: `${result.sentiment.neutralPercent}%` }}></div>
                            <div className="bg-rose-500 h-full" style={{ width: `${result.sentiment.bearishPercent}%` }}></div>
                          </div>
                          <div className="text-[10px] text-center text-slate-500">
                            Neutral Sentiment: {result.sentiment.neutralPercent}%
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-slate-900 pt-4 mt-4">
                        <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">News Synthesis</span>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {result.sentiment.recentNewsSentiment}
                        </p>
                      </div>
                    </div>

                  </div>
                )}

                {/* 2. SWOT PROFILE TAB */}
                {activeTab === 'swot' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Strengths */}
                    <div className="glass-card p-6 rounded-xl border border-slate-900 bg-emerald-950/5 relative">
                      <div className="absolute top-4 right-4 text-emerald-500/20 font-heading font-black text-5xl uppercase pointer-events-none select-none">S</div>
                      <h3 className="text-base font-bold font-heading text-emerald-400 mb-4 flex items-center gap-2">
                        <Check className="w-5 h-5 text-emerald-400" /> Key Strengths
                      </h3>
                      <ul className="space-y-3">
                        {result.swot.strengths.map((str, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start text-sm text-slate-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0"></span>
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Weaknesses */}
                    <div className="glass-card p-6 rounded-xl border border-slate-900 bg-rose-950/5 relative">
                      <div className="absolute top-4 right-4 text-rose-500/20 font-heading font-black text-5xl uppercase pointer-events-none select-none">W</div>
                      <h3 className="text-base font-bold font-heading text-rose-400 mb-4 flex items-center gap-2">
                        <XCircle className="w-4.5 h-4.5 text-rose-400" /> Strategic Weaknesses
                      </h3>
                      <ul className="space-y-3">
                        {result.swot.weaknesses.map((wk, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start text-sm text-slate-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0"></span>
                            <span>{wk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Opportunities */}
                    <div className="glass-card p-6 rounded-xl border border-slate-900 bg-indigo-950/5 relative">
                      <div className="absolute top-4 right-4 text-indigo-500/20 font-heading font-black text-5xl uppercase pointer-events-none select-none">O</div>
                      <h3 className="text-base font-bold font-heading text-indigo-400 mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-indigo-400" /> Growth Opportunities
                      </h3>
                      <ul className="space-y-3">
                        {result.swot.opportunities.map((opp, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start text-sm text-slate-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0"></span>
                            <span>{opp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Threats */}
                    <div className="glass-card p-6 rounded-xl border border-slate-900 bg-amber-950/5 relative">
                      <div className="absolute top-4 right-4 text-amber-500/20 font-heading font-black text-5xl uppercase pointer-events-none select-none">T</div>
                      <h3 className="text-base font-bold font-heading text-amber-400 mb-4 flex items-center gap-2">
                        <ShieldAlert className="w-4.5 h-4.5 text-amber-400" /> Market Threats
                      </h3>
                      <ul className="space-y-3">
                        {result.swot.threats.map((thr, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start text-sm text-slate-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0"></span>
                            <span>{thr}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                )}

                {/* 3. FINANCIALS TAB */}
                {activeTab === 'financials' && (
                  <div className="space-y-6">
                    <div className="glass-card p-6 rounded-xl border border-slate-900">
                      <h3 className="text-base font-bold font-heading text-slate-200 mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-indigo-400" /> Historical Financial Trends
                      </h3>

                      {isMounted ? (
                        <div className="w-full h-80">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={result.financialMetrics.revenueHistory}
                              margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
                            >
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.4} />
                              <XAxis dataKey="year" stroke="#64748b" tickLine={false} />
                              <YAxis stroke="#64748b" tickLine={false} />
                              <Tooltip 
                                contentStyle={{ 
                                  backgroundColor: '#0f172a', 
                                  borderColor: '#334155',
                                  color: '#f8fafc',
                                  borderRadius: '8px'
                                }} 
                              />
                              <Legend wrapperStyle={{ paddingTop: '15px' }} />
                              <Bar name="Revenue" dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
                              <Bar name="Net Income" dataKey="netIncome" fill="#10b981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      ) : (
                        <div className="w-full h-80 bg-slate-950 rounded-lg flex items-center justify-center border border-slate-900">
                          <span className="text-slate-500 text-sm">Loading historical data trends...</span>
                        </div>
                      )}
                      
                      <div className="text-center text-xs text-slate-500 mt-4">
                        Note: Revenue and Income units represent Billions (USD) or Crores (INR) as reported in financial statements.
                      </div>
                    </div>

                    <div className="glass-card p-6 rounded-xl border border-slate-900">
                      <h3 className="text-base font-bold font-heading text-slate-200 mb-4">
                        Revenue History Data Table
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-800 text-slate-500 font-semibold text-xs uppercase tracking-wider">
                              <th className="py-3 px-4">Fiscal Year</th>
                              <th className="py-3 px-4 text-right">Revenue</th>
                              <th className="py-3 px-4 text-right">Net Income</th>
                              <th className="py-3 px-4 text-right">Net Margin</th>
                            </tr>
                          </thead>
                          <tbody>
                            {result.financialMetrics.revenueHistory.map((row, idx) => {
                              const calculatedMargin = row.revenue > 0 
                                ? ((row.netIncome / row.revenue) * 100).toFixed(1) + '%' 
                                : '0%';
                              return (
                                <tr key={idx} className="border-b border-slate-900 hover:bg-slate-900/20 font-mono text-slate-300">
                                  <td className="py-3 px-4 font-semibold text-slate-200">{row.year}</td>
                                  <td className="py-3 px-4 text-right">{row.revenue}</td>
                                  <td className={`py-3 px-4 text-right ${row.netIncome >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {row.netIncome}
                                  </td>
                                  <td className="py-3 px-4 text-right text-slate-400">{calculatedMargin}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. THESIS & RISKS TAB */}
                {activeTab === 'thesis' && (
                  <div className="space-y-6">
                    
                    {/* Core Arguments */}
                    <div className="glass-card p-6 rounded-xl border border-slate-900">
                      <h3 className="text-base font-bold font-heading text-slate-200 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-indigo-400" /> Investment Committee Core Thesis
                      </h3>
                      <div className="space-y-4">
                        {result.investmentThesis.coreArguments.map((arg, idx) => (
                          <div key={idx} className="flex gap-4 p-4 rounded-lg bg-slate-950 border border-slate-900/60 items-start">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-500/10 text-indigo-400 font-mono text-xs font-bold shrink-0">
                              {idx + 1}
                            </span>
                            <p className="text-sm text-slate-300 leading-relaxed">
                              {arg}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Risk Register Table */}
                    <div className="glass-card p-6 rounded-xl border border-slate-900">
                      <h3 className="text-base font-bold font-heading text-slate-200 mb-4 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-indigo-400" /> Identified Risk Vectors & Mitigations
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-800 text-slate-500 font-semibold text-xs uppercase tracking-wider">
                              <th className="py-3 px-4">Identified Risk Factor</th>
                              <th className="py-3 px-4 text-center">Severity</th>
                              <th className="py-3 px-4">Proposed Mitigation / Hedge Strategy</th>
                            </tr>
                          </thead>
                          <tbody>
                            {result.investmentThesis.keyRisks.map((item, idx) => (
                              <tr key={idx} className="border-b border-slate-900 hover:bg-slate-900/20 text-slate-300">
                                <td className="py-4 px-4 font-semibold text-slate-200 max-w-[280px]">
                                  {item.risk}
                                </td>
                                <td className="py-4 px-4 text-center">
                                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold inline-block border ${
                                    item.severity === 'HIGH'
                                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                                      : item.severity === 'MEDIUM'
                                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                                      : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400'
                                  }`}>
                                    {item.severity}
                                  </span>
                                </td>
                                <td className="py-4 px-4 text-slate-400 text-xs leading-relaxed max-w-[350px]">
                                  {item.mitigation}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                
              </div>

              {/* Collapsible Agent Terminal Logs at the bottom */}
              <div className="no-print border border-slate-900 rounded-xl overflow-hidden bg-slate-950/60">
                <div className="bg-slate-900/50 px-4 py-3 border-b border-slate-900 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-indigo-400" /> Research Node execution steps
                  </span>
                  <span className="text-[10px] bg-slate-950 border border-slate-800 text-slate-500 px-2 py-0.5 rounded font-mono">
                    Completed 100%
                  </span>
                </div>
                <div className="p-4 font-mono text-xs text-slate-400 space-y-2 max-h-48 overflow-y-auto">
                  {result.steps?.map((step, idx) => (
                    <div key={idx} className="flex gap-2 items-start">
                      <span className="text-emerald-500 shrink-0">[✓]</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}
