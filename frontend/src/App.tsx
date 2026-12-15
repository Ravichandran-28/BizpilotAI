import React, { useState } from 'react';
import { 
  BarChart3, Search, DollarSign, Users, ShieldAlert, TrendingUp, Lightbulb, FileText, 
  Upload, FileSpreadsheet, Sparkles, RefreshCw, Download, Table, Wand2, MessageSquare, 
  ArrowUpRight, Award, CheckCircle2, PieChart as PieChartIcon, Layers, Play, Star,
  Share2, Zap, Cpu, Globe, Check, Sliders, Activity, Bell, Flame, Database, ArrowRight,
  ChevronRight, Lock, Command, Bot
} from 'lucide-react';
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, 
  XAxis, YAxis, Tooltip, CartesianGrid, PieChart, 
  Pie, Cell
} from 'recharts';

import executiveImg from './assets/executive.png';

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [activeDomain, setActiveDomain] = useState('Automation');
  const [workspaceTab, setWorkspaceTab] = useState('overview');

  const [dataset, setDataset] = useState({
    filename: 'Sales_Data.xlsx',
    size: '1.45 MB',
    rows: 25000,
    cols: 12,
    numCols: 5,
    catCols: 7,
    missing: 2,
    quality: 98,
    records: [
      { Order_ID: 'ORD-1001', Order_Date: '2026-01-15', Category: 'Cloud SaaS', Region: 'North America', Quantity: 24, Unit_Price: 450, Total_Sales: 10800, Profit: 3780 },
      { Order_ID: 'ORD-1002', Order_Date: '2026-01-18', Category: 'Cybersecurity', Region: 'Europe', Quantity: 12, Unit_Price: 850, Total_Sales: 10200, Profit: 3570 },
      { Order_ID: 'ORD-1003', Order_Date: '2026-02-02', Category: 'Analytics', Region: 'Asia Pacific', Quantity: 30, Unit_Price: 320, Total_Sales: 9600, Profit: 3360 },
      { Order_ID: 'ORD-1004', Order_Date: '2026-02-14', Category: 'Hardware', Region: 'North America', Quantity: 8, Unit_Price: 1200, Total_Sales: 9600, Profit: 2400 },
      { Order_ID: 'ORD-1005', Order_Date: '2026-03-01', Category: 'Cloud SaaS', Region: 'Europe', Quantity: 45, Unit_Price: 450, Total_Sales: 20250, Profit: 7087.5 }
    ]
  });

  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your AI Data Analyst Assistant. Ask me any question about revenue, top performers, regional splits, risks, or trends!' }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Sample data for live widgets
  const lineTrendData = [
    { month: 'Jan', Sales: 120000, Profit: 42000 },
    { month: 'Feb', Sales: 145000, Profit: 50750 },
    { month: 'Mar', Sales: 160000, Profit: 56000 },
    { month: 'Apr', Sales: 155000, Profit: 54250 },
    { month: 'May', Sales: 189000, Profit: 66150 },
    { month: 'Jun', Sales: 210000, Profit: 73500 },
    { month: 'Jul', Sales: 245000, Profit: 85750 },
    { month: 'Aug', Sales: 280000, Profit: 98000 }
  ];

  const categoryBarData = [
    { category: 'Cloud SaaS', Sales: 450000 },
    { category: 'Cybersecurity', Sales: 320000 },
    { category: 'Analytics', Sales: 280000 },
    { category: 'Hardware', Sales: 190000 },
    { category: 'Services', Sales: 140000 }
  ];

  const donutRegionData = [
    { name: 'North America', value: 45, color: '#2563eb' },
    { name: 'Europe', value: 25, color: '#10b981' },
    { name: 'Asia Pacific', value: 20, color: '#f59e0b' },
    { name: 'Latin America', value: 10, color: '#8b5cf6' }
  ];

  const miniBarData = [
    { name: 'M', val: 40 },
    { name: 'T', val: 70 },
    { name: 'W', val: 55 },
    { name: 'T', val: 90 },
    { name: 'F', val: 65 },
    { name: 'S', val: 80 },
    { name: 'S', val: 95 }
  ];

  const miniLineData = [
    { day: '1', v: 30 }, { day: '2', v: 45 }, { day: '3', v: 35 },
    { day: '4', v: 60 }, { day: '5', v: 52 }, { day: '6', v: 78 },
    { day: '7', v: 95 }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setDataset(prev => ({
        ...prev,
        filename: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
      }));
    }
  };

  const handleSendChat = (prompt?: string) => {
    const text = prompt || chatInput;
    if (!text.trim()) return;

    const newMsgs = [...chatMessages, { sender: 'user', text }];
    setChatMessages(newMsgs);
    if (!prompt) setChatInput('');

    setTimeout(() => {
      let response = '';
      const q = text.toLowerCase();
      if (q.includes('top 5') || q.includes('top product') || q.includes('best')) {
        response = `Based on your dataset **${dataset.filename}**, the top revenue generators are:\n1. Cloud SaaS ($450,000)\n2. Cybersecurity ($320,000)\n3. Analytics ($280,000)\n4. Hardware ($190,000)\n5. Services ($140,000).`;
      } else if (q.includes('region') || q.includes('country')) {
        response = `Analysis shows **North America** generates the highest overall revenue, contributing **45%** of total sales in ${dataset.filename}.`;
      } else if (q.includes('decrease') || q.includes('risk')) {
        response = `Risk Analysis:\n• Secondary Region Lag: Conversion rate dropped by 12% in Europe.\n• Price Variance: High unit cost variation erodes profit margin on hardware orders.`;
      } else {
        response = `Indexed **${dataset.rows.toLocaleString()} dataset records**. Total sales accumulates to **$1,509,000** with an average order value of **$60.36**. Data quality is **${dataset.quality}%**.`;
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: response }]);
    }, 400);
  };

  const domainTabs = ['Automation', 'Satisfaction', 'Awareness', 'Data-Driven Insights', 'Optimization'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30 selection:text-blue-100 overflow-x-hidden">
      
      {/* HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-6 lg:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-blue-400 flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-blue-500/25">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1 font-heading">
              GENAI <span className="text-blue-500 text-sm">✦</span>
            </span>
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest -mt-1">Smart Enterprise</span>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
          <button onClick={() => setActiveTab('landing')} className={`hover:text-blue-400 transition-colors ${activeTab === 'landing' ? 'text-blue-400 font-bold' : ''}`}>Home</button>
          <a href="#features" className="hover:text-blue-400 transition-colors">Services</a>
          <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
          <a href="#domain" className="hover:text-blue-400 transition-colors">Pricing</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          <button onClick={() => setActiveTab('workspace')} className={`px-3 py-1.5 rounded-lg border border-blue-500/30 hover:bg-blue-500/10 text-blue-400 transition-all text-xs font-bold flex items-center gap-1.5 ${activeTab === 'workspace' ? 'bg-blue-600 text-white border-blue-600' : ''}`}>
            <BarChart3 className="w-3.5 h-3.5" /> Workspace
          </button>
        </nav>

        {/* Right CTA Button */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('workspace')}
            className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs tracking-wide shadow-md hover:border-blue-500/50 transition-all flex items-center gap-2"
          >
            Get Support
          </button>
        </div>
      </header>

      {/* LANDING SCREEN PRESENTATION */}
      {activeTab === 'landing' && (
        <main className="space-y-24 pb-20">
          
          {/* 1. HERO SECTION */}
          <section className="relative pt-16 pb-20 px-6 lg:px-12 max-w-7xl mx-auto text-center gradient-glow">
            
            {/* Floating App Pod Cards Around Hero */}
            <div className="hidden lg:block pointer-events-none">
              {/* Pod 1 Top-Left: Slack */}
              <div className="absolute top-12 left-10 animate-float-slow bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-xl flex items-center gap-3 text-slate-800 dark:text-slate-200">
                <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-lg">
                  #
                </div>
                <div className="text-left text-xs">
                  <div className="font-bold">Slack Sync</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Agent Active</div>
                </div>
              </div>

              {/* Pod 2 Mid-Left: GitHub */}
              <div className="absolute top-48 left-0 animate-float-reverse bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-xl flex items-center gap-3 text-slate-800 dark:text-slate-200">
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center font-bold">
                  <Zap className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-left text-xs">
                  <div className="font-bold">Automated CI/CD</div>
                  <div className="text-[10px] text-emerald-500 font-semibold">100% Verified</div>
                </div>
              </div>

              {/* Pod 3 Bottom-Left: Sparkles */}
              <div className="absolute bottom-6 left-16 animate-float-slow bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-xl flex items-center gap-3 text-slate-800 dark:text-slate-200">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-left text-xs">
                  <div className="font-bold">Smart Insights</div>
                  <div className="text-[10px] text-amber-500 font-semibold">+18% Revenue Lift</div>
                </div>
              </div>

              {/* Pod 4 Top-Right: OpenAI */}
              <div className="absolute top-12 right-10 animate-float-reverse bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-xl flex items-center gap-3 text-slate-800 dark:text-slate-200">
                <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="text-left text-xs">
                  <div className="font-bold">Autonomous AI</div>
                  <div className="text-[10px] text-blue-500 font-semibold">Real-time reasoning</div>
                </div>
              </div>

              {/* Pod 5 Mid-Right: Connect */}
              <div className="absolute top-52 right-0 animate-float-slow bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-xl flex items-center gap-3 text-slate-800 dark:text-slate-200">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="text-left text-xs">
                  <div className="font-bold">Multi-Node API</div>
                  <div className="text-[10px] text-indigo-400 font-semibold">Connected</div>
                </div>
              </div>

              {/* Pod 6 Bottom-Right: Chart */}
              <div className="absolute bottom-6 right-16 animate-float-reverse bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-xl flex items-center gap-3 text-slate-800 dark:text-slate-200">
                <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div className="text-left text-xs">
                  <div className="font-bold">Predictive Model</div>
                  <div className="text-[10px] text-rose-400 font-semibold">98.4% Accuracy</div>
                </div>
              </div>
            </div>

            {/* Central Hero Content */}
            <div className="max-w-3xl mx-auto space-y-6 pt-6">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white font-heading leading-tight">
                Seamless Intelligence <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-600">
                  Limitless Growth
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                AI Agents that automate, optimize, & integrate your digital ecosystem, delivering precision and innovation across every enterprise domain.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => setActiveTab('workspace')}
                  className="px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 transition-all flex items-center gap-2 group"
                >
                  Discover the Platform
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* 2. "OUR AI INTELLIGENT FEATURES" BENTO GRID SECTION */}
          <section id="features" className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
            <div className="text-center space-y-2">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                Our AI Intelligent Features
              </h2>
              <p className="text-sm text-slate-400 max-w-xl mx-auto">
                Purpose-built autonomous capabilities designed to streamline operations and unlock data value.
              </p>
            </div>

            {/* 4 Bento Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
              
              {/* Card 1 (Top Left / 7 cols): Automate Your Sales */}
              <div className="lg:col-span-7 bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-7 shadow-xl hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white font-heading">Automate Your Sales</h3>
                  <p className="text-xs text-slate-400 mt-1">Let AI handle scheduling, avoid conflicts, and free up your time.</p>
                </div>

                {/* Embedded Live Dashboard Widget */}
                <div className="bg-slate-950/90 border border-slate-800/80 rounded-2xl p-5 space-y-4 shadow-inner">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span className="text-xs font-bold text-slate-300">$256.18k Sales Stats</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">Live Sync</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-36 bg-slate-900/60 rounded-xl p-2 border border-slate-800">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={donutRegionData} dataKey="value" innerRadius={25} outerRadius={40}>
                            {donutRegionData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="h-36 bg-slate-900/60 rounded-xl p-2 border border-slate-800">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={miniLineData}>
                          <Line type="monotone" dataKey="v" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2 (Top Right / 5 cols): Adaptive Availability */}
              <div className="lg:col-span-5 bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-7 shadow-xl hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white font-heading">Adaptive Availability</h3>
                  <p className="text-xs text-slate-400 mt-1">AI adjusts your schedule dynamically to match priorities.</p>
                </div>

                {/* Embedded Widget */}
                <div className="bg-slate-950/90 border border-slate-800/80 rounded-2xl p-5 space-y-3 shadow-inner">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-300">Priority Band</span>
                    <span className="font-bold text-emerald-400">$320 / hr Peak</span>
                  </div>

                  <div className="h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={miniBarData}>
                        <Bar dataKey="val" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Card 3 (Bottom Left / 5 cols): Smart Notifications */}
              <div className="lg:col-span-5 bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-7 shadow-xl hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white font-heading">Smart Notifications</h3>
                  <p className="text-xs text-slate-400 mt-1">Never miss a deadline. Agents send reminders and updates proactively.</p>
                </div>

                {/* Embedded Widget */}
                <div className="bg-slate-950/90 border border-slate-800/80 rounded-2xl p-5 space-y-3 shadow-inner">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Total Subscribe</div>
                      <div className="text-2xl font-extrabold text-white">61,000</div>
                    </div>
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center border-2 border-slate-900">A</div>
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center border-2 border-slate-900">S</div>
                      <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center border-2 border-slate-900">+</div>
                    </div>
                  </div>

                  <div className="p-2.5 bg-slate-900/70 rounded-xl border border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
                    <span>⚡ AI Agent queued 24 report updates</span>
                    <span className="text-blue-400 font-semibold">Just now</span>
                  </div>
                </div>
              </div>

              {/* Card 4 (Bottom Right / 7 cols): Smart Data Analytics */}
              <div className="lg:col-span-7 bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-7 shadow-xl hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white font-heading">Smart Data Analytics</h3>
                  <p className="text-xs text-slate-400 mt-1">From email sorting to lead qualification, customize tasks with ease.</p>
                </div>

                {/* Embedded Widget */}
                <div className="bg-slate-950/90 border border-slate-800/80 rounded-2xl p-5 space-y-4 shadow-inner">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">Data Analytics & Lead Flow</span>
                    <span className="text-emerald-400 font-semibold">98% Accuracy</span>
                  </div>

                  <div className="h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={lineTrendData.slice(0, 6)}>
                        <Line type="monotone" dataKey="Sales" stroke="#60a5fa" strokeWidth={2.5} />
                        <Line type="monotone" dataKey="Profit" stroke="#34d399" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* 3. "PRECISION-BUILT AI FOR EVERY DOMAIN" SECTION */}
          <section id="domain" className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                Precision-Built AI for Every Domain
              </h2>

              {/* Interactive Domain Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {domainTabs.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveDomain(tab)}
                    className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                      activeDomain === tab
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Split Content: Left Feature Bullets, Right Node Workflow Graph */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-slate-900/60 border border-slate-800 rounded-3xl p-8 lg:p-12">
              
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <h3 className="text-2xl font-bold text-white font-heading leading-tight">
                  Why Partner with Our Powerful Agents?
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Partner with our AI agents for fast, reliable support, automated workflows, and enhanced customer experience 24/7.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 text-xs text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div><strong className="text-white">Always-On Intelligence</strong> for real time decision making</div>
                  </div>

                  <div className="flex items-start gap-3 text-xs text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div><strong className="text-white">Continuous Self-Learning</strong> to improve over time</div>
                  </div>

                  <div className="flex items-start gap-3 text-xs text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div><strong className="text-white">Enterprise-Grade Integrations</strong> across your tech stack</div>
                  </div>

                  <div className="flex items-start gap-3 text-xs text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div><strong className="text-white">Performance Optimized</strong> by Design for speed and scale</div>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => setActiveTab('workspace')}
                    className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/30 transition-all"
                  >
                    Automate Today
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Workflow Node Graph */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="relative w-full max-w-md h-72 bg-slate-950 border border-slate-800 rounded-3xl p-6 flex items-center justify-center overflow-hidden shadow-inner">
                  
                  {/* Central Node */}
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/40 z-10 font-bold text-xl">
                    <Sparkles className="w-8 h-8" />
                  </div>

                  {/* Surround Connected Nodes */}
                  <div className="absolute top-6 left-8 bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs font-bold text-slate-200 flex items-center gap-2 shadow-md">
                    <Database className="w-4 h-4 text-emerald-400" /> Database
                  </div>

                  <div className="absolute top-6 right-8 bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs font-bold text-slate-200 flex items-center gap-2 shadow-md">
                    <Globe className="w-4 h-4 text-blue-400" /> Webhooks
                  </div>

                  <div className="absolute bottom-6 left-8 bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs font-bold text-slate-200 flex items-center gap-2 shadow-md">
                    <FileSpreadsheet className="w-4 h-4 text-purple-400" /> Excel
                  </div>

                  <div className="absolute bottom-6 right-8 bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs font-bold text-slate-200 flex items-center gap-2 shadow-md">
                    <Zap className="w-4 h-4 text-amber-400" /> Automation
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* 4. TESTIMONIAL SPOTLIGHT & REVIEW CARDS */}
          <section className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
            
            {/* Featured Executive Spotlight Card */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 lg:p-12 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Left Photo with Play button */}
              <div className="md:col-span-5 relative group">
                <img 
                  src={executiveImg} 
                  alt="Alexander Wolfe" 
                  className="w-full h-80 object-cover rounded-2xl border border-slate-700 shadow-md group-hover:scale-[1.01] transition-transform" 
                />
                <div className="absolute inset-0 bg-slate-950/20 rounded-2xl flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-blue-600/90 hover:bg-blue-500 text-white flex items-center justify-center shadow-xl cursor-pointer transition-transform hover:scale-110">
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </div>
                </div>
              </div>

              {/* Right Quote details */}
              <div className="md:col-span-7 space-y-6">
                <div className="text-6xl text-blue-500 font-serif leading-none opacity-80">“</div>
                <blockquote className="text-lg sm:text-xl font-medium text-slate-200 leading-relaxed -mt-4">
                  "This isn't just automation it's augmentation. Our workflows are sharper, faster, and infinitely more scalable with AI Agents at the core."
                </blockquote>
                <div>
                  <h4 className="font-bold text-base text-white">Alexander Wolfe</h4>
                  <p className="text-xs text-blue-400 font-semibold">— Chief Strategy Officer</p>
                </div>
              </div>
            </div>

            {/* 3 Bottom Customer Review Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-sm hover:border-slate-700 transition-all">
                <div className="flex text-amber-400 gap-1 text-xs">
                  <Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  "The precision and adaptability of these AI agents have redefined our operational standards. What once took teams of analysis is now delivered instantly with safer accuracy."
                </p>
                <div>
                  <div className="font-bold text-xs text-white">Isabella Moreau</div>
                  <div className="text-[10px] text-slate-500">VP of Global Operations</div>
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-sm hover:border-slate-700 transition-all">
                <div className="flex text-amber-400 gap-1 text-xs">
                  <Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  "This platform feels less like software and more like a true executive partner. It anticipates our needs, eliminates inefficiencies, & consistently gives us back valuable, productive time."
                </p>
                <div>
                  <div className="font-bold text-xs text-white">David Lang</div>
                  <div className="text-[10px] text-slate-500">Managing Director</div>
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-sm hover:border-slate-700 transition-all">
                <div className="flex text-amber-400 gap-1 text-xs">
                  <Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  "Integration is seamless, the intelligence is truly remarkable, and the scalability is virtually limitless. These AI Agents set a bold new benchmark for intelligent enterprise automation."
                </p>
                <div>
                  <div className="font-bold text-xs text-white">Sofia Richter</div>
                  <div className="text-[10px] text-slate-500">Chief Innovation Officer</div>
                </div>
              </div>

            </div>
          </section>

          {/* 5. "LET'S TALK" FOOTER SECTION */}
          <footer id="contact" className="border-t border-slate-800/80 pt-16 pb-12 px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col lg:flex-row justify-between gap-10">
              
              <div className="space-y-4 max-w-md">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-blue-500" />
                  <span className="font-extrabold text-2xl text-white font-heading">GENAI</span>
                </div>
                <h3 className="text-3xl font-extrabold text-white font-heading">Let's Talk</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Step into the future of automation. Partner with us to craft bespoke AI solutions delivering unmatched efficiency, scalability & precision.
                </p>
              </div>

              {/* 4 Footer Columns */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
                <div className="space-y-3">
                  <div className="font-bold text-white uppercase tracking-wider">About Us</div>
                  <ul className="space-y-2 text-slate-400">
                    <li><a href="#" className="hover:text-blue-400">Overview</a></li>
                    <li><a href="#" className="hover:text-blue-400">Careers</a></li>
                    <li><a href="#" className="hover:text-blue-400">Press</a></li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="font-bold text-white uppercase tracking-wider">Services</div>
                  <ul className="space-y-2 text-slate-400">
                    <li><a href="#" className="hover:text-blue-400">Automation</a></li>
                    <li><a href="#" className="hover:text-blue-400">Data Insights</a></li>
                    <li><a href="#" className="hover:text-blue-400">AI Development</a></li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="font-bold text-white uppercase tracking-wider">Quick Links</div>
                  <ul className="space-y-2 text-slate-400">
                    <li><a href="#" className="hover:text-blue-400">Help Center</a></li>
                    <li><a href="#" className="hover:text-blue-400">Terms</a></li>
                    <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="font-bold text-white uppercase tracking-wider">Resources</div>
                  <ul className="space-y-2 text-slate-400">
                    <li><a href="#" className="hover:text-blue-400">Product Guide</a></li>
                    <li><a href="#" className="hover:text-blue-400">Documentation</a></li>
                    <li><a href="#" className="hover:text-blue-400">Case Studies</a></li>
                  </ul>
                </div>
              </div>

            </div>

            {/* Bottom copyright bar */}
            <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
              <div>© 2026 GENAI Lab. All Rights Reserved.</div>
              <div className="flex gap-4 text-slate-400">
                <a href="#" className="hover:text-blue-400">Twitter</a>
                <a href="#" className="hover:text-blue-400">LinkedIn</a>
                <a href="#" className="hover:text-blue-400">GitHub</a>
              </div>
            </div>
          </footer>

        </main>
      )}

      {/* WORKSPACE VIEW (DATA ANALYST DASHBOARD) */}
      {activeTab === 'workspace' && (
        <div className="flex h-[calc(100vh-73px)] overflow-hidden">
          {/* Workspace Sub-sidebar */}
          <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-4 z-30 shrink-0">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Workspace</span>
                <button onClick={() => setActiveTab('landing')} className="text-[11px] text-blue-400 font-semibold hover:underline">
                  ← Back
                </button>
              </div>

              <nav className="space-y-1">
                <button onClick={() => setWorkspaceTab('overview')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${workspaceTab === 'overview' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                  <BarChart3 className="w-4 h-4" /> Overview & Upload
                </button>
                <button onClick={() => setWorkspaceTab('dashboard')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${workspaceTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                  <TrendingUp className="w-4 h-4" /> AI Dashboard
                </button>
                <button onClick={() => setWorkspaceTab('explorer')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${workspaceTab === 'explorer' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                  <Table className="w-4 h-4 text-emerald-400" /> Data Explorer
                </button>
                <button onClick={() => setWorkspaceTab('ask-ai')} className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold ${workspaceTab === 'ask-ai' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 text-indigo-400" /> Ask AI
                  </div>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-blue-500/20 text-blue-400">AI</span>
                </button>
              </nav>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs">
              <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Active File</div>
              <div className="font-bold text-white truncate">{dataset.filename}</div>
              <div className="text-[10px] text-slate-400">{dataset.rows.toLocaleString()} rows • {dataset.cols} cols</div>
            </div>
          </aside>

          {/* Main Workspace Body */}
          <main className="flex-1 overflow-y-auto p-8 bg-slate-950">
            {workspaceTab === 'overview' && (
              <div className="max-w-5xl mx-auto space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
                  <div className="text-center max-w-md mx-auto">
                    <h3 className="font-bold text-xl text-white">Upload Dataset</h3>
                    <p className="text-xs text-slate-400 mt-1">Upload CSV or XLSX file to trigger instant AI analysis</p>
                  </div>

                  <div className="border-2 border-dashed border-slate-800 hover:border-blue-500 rounded-2xl p-10 text-center bg-slate-950/50 flex flex-col items-center justify-center gap-4">
                    <Upload className="w-12 h-12 text-blue-500" />
                    <div>
                      <p className="text-sm font-bold text-slate-200">Drag and drop your dataset file here</p>
                      <p className="text-xs text-slate-400">Supported formats: <span className="font-bold text-blue-400">CSV, XLSX</span></p>
                    </div>
                    <label className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs cursor-pointer shadow-md">
                      Upload Dataset
                      <input type="file" accept=".csv, .xlsx, .xls" className="hidden" onChange={handleFileUpload} />
                    </label>
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <FileSpreadsheet className="w-10 h-10 text-emerald-400" />
                      <div>
                        <h4 className="font-bold text-sm text-white">{dataset.filename}</h4>
                        <p className="text-xs text-slate-400">Size: {dataset.size} • Verified Format</p>
                      </div>
                    </div>
                    <button onClick={() => setWorkspaceTab('dashboard')} className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md">
                      Analyze Dataset
                    </button>
                  </div>
                </div>
              </div>
            )}

            {workspaceTab === 'dashboard' && (
              <div className="max-w-6xl mx-auto space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-1">
                    <div className="text-xs text-slate-400 font-bold uppercase">Total Sales</div>
                    <div className="text-2xl font-extrabold text-white">$1,509,000</div>
                    <div className="text-xs text-emerald-400">+14.2% Growth</div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-1">
                    <div className="text-xs text-slate-400 font-bold uppercase">Avg Order Value</div>
                    <div className="text-2xl font-extrabold text-white">$385.50</div>
                    <div className="text-xs text-blue-400">Verified KPI</div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-1">
                    <div className="text-xs text-slate-400 font-bold uppercase">Total Orders</div>
                    <div className="text-2xl font-extrabold text-white">{dataset.rows.toLocaleString()}</div>
                    <div className="text-xs text-emerald-400">100% Valid</div>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
                  <h4 className="font-bold text-sm text-white">Monthly Sales Trend</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={lineTrendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="month" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip />
                        <Line type="monotone" dataKey="Sales" stroke="#3b82f6" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {workspaceTab === 'explorer' && (
              <div className="max-w-6xl mx-auto space-y-4">
                <h3 className="font-bold text-lg text-white">Data Records Preview</h3>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="border-b border-slate-800 font-bold text-white">
                      <tr>
                        <th className="p-2">Order ID</th>
                        <th className="p-2">Date</th>
                        <th className="p-2">Category</th>
                        <th className="p-2">Region</th>
                        <th className="p-2">Sales</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {dataset.records.map((r, i) => (
                        <tr key={i}>
                          <td className="p-2">{r.Order_ID}</td>
                          <td className="p-2">{r.Order_Date}</td>
                          <td className="p-2">{r.Category}</td>
                          <td className="p-2">{r.Region}</td>
                          <td className="p-2 font-bold text-emerald-400">${r.Total_Sales.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {workspaceTab === 'ask-ai' && (
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl h-[480px] flex flex-col">
                  <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    {chatMessages.map((m, idx) => (
                      <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : ''}`}>
                        <div className={`p-4 rounded-2xl text-xs max-w-lg ${m.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-200'}`}>
                          {m.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-slate-800 flex gap-3">
                    <input 
                      type="text" 
                      value={chatInput} 
                      onChange={e => setChatInput(e.target.value)} 
                      onKeyDown={e => e.key === 'Enter' && handleSendChat()} 
                      placeholder="Ask a question about your dataset..." 
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white" 
                    />
                    <button onClick={() => handleSendChat()} className="bg-blue-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl">
                      Send
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      )}

    </div>
  );
}
