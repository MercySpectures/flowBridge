import React, { useState } from "react";
import { ArrowRight, Globe, Shield, Zap, TrendingUp, Users, DollarSign, Award, Bot } from "lucide-react";
import { motion } from "motion/react";

interface LandingPageProps {
  onStart: () => void;
  onExploreDemo: () => void;
}

export default function LandingPage({ onStart, onExploreDemo }: LandingPageProps) {
  const [activeTab, setActiveTab] = useState<'pay' | 'score' | 'capital' | 'ai'>('pay');

  const testimonials = [
    {
      quote: "Before FlowBridge, waiting 60 days for international buyer payments crippled our cash flow. Now, we upload our export invoices and receive funds in INR within 2 hours.",
      author: "Priya Sharma",
      role: "CEO, Jaipur Textiles Ltd.",
      score: "840 Platinum Score"
    },
    {
      quote: "Underwriting traditional banks asked for collateral we didn't have. FlowBridge's transaction-based FlowScore unlocked a ₹12L capital limit based on our real export volume.",
      author: "Amit Patel",
      role: "Founder, Deccan Agri-Foods",
      score: "790 Gold Score"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 font-sans antialiased overflow-x-hidden selection:bg-teal-500 selection:text-slate-900" id="landing-page-root">
      
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-955/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4" id="landing-header">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg shadow-teal-500/10">
              <span className="text-slate-950 font-black text-xl">F</span>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-teal-400 bg-clip-text text-transparent">FlowBridge</span>
              <span className="text-[10px] block text-teal-400 font-mono tracking-widest uppercase font-bold">Global MSME FinOS</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#growth-loop" className="hover:text-teal-400 transition-colors">Growth Loop</a>
            <a href="#how-it-works" className="hover:text-teal-400 transition-colors">Underwriting</a>
            <a href="#features-tab" className="hover:text-teal-400 transition-colors">Core Suite</a>
            <a href="#success-stories" className="hover:text-teal-400 transition-colors">MSME Success</a>
          </nav>
          <div className="flex items-center space-x-4">
            <button 
              id="btn-nav-demo"
              onClick={onExploreDemo}
              className="px-4 py-2 text-xs font-bold text-teal-400 border border-teal-500/30 hover:border-teal-400 rounded-lg transition-all hover:bg-teal-500/5"
            >
              Explore Sandbox
            </button>
            <button 
              id="btn-nav-start"
              onClick={onStart}
              className="px-4 py-2.5 text-xs font-black bg-white hover:bg-teal-400 text-slate-950 hover:text-slate-950 rounded-lg transition-all uppercase tracking-wider flex items-center gap-1.5"
            >
              Get Started <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 max-w-7xl mx-auto" id="hero-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              BRIDGING THE $240 BILLION MSME CREDIT GAP
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Turn every global payment <br />
              <span className="bg-gradient-to-r from-teal-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">into financial trust.</span>
            </h1>

            <p className="text-slate-300 text-lg md:text-xl max-w-2xl leading-relaxed">
              FlowBridge is the global Financial Operating System that uses your cross-border transaction telemetry to instantly underwrite and unlock flexible working capital without collateral.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="hero-btn-start"
                onClick={onStart}
                className="px-8 py-4 text-xs font-black bg-white hover:bg-teal-400 text-slate-950 hover:text-slate-950 rounded-xl shadow-lg transition-all duration-300 uppercase tracking-widest flex items-center justify-center gap-2"
              >
                Access Working Capital Now <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="hero-btn-sandbox"
                onClick={onExploreDemo}
                className="px-8 py-4 text-xs font-bold bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 rounded-xl transition-all text-slate-200 uppercase tracking-widest flex items-center justify-center gap-2"
              >
                Launch Sandbox Environment
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-800/60 max-w-xl">
              <div>
                <span className="block text-2xl md:text-3xl font-bold text-white font-mono">1 USD</span>
                <span className="block text-xs text-slate-400">Live FX = ₹84.20 INR</span>
              </div>
              <div>
                <span className="block text-2xl md:text-3xl font-bold text-white font-mono">₹15L+</span>
                <span className="block text-xs text-slate-400">Max Credit Limit</span>
              </div>
              <div>
                <span className="block text-2xl md:text-3xl font-bold text-teal-400 font-mono">0%</span>
                <span className="block text-xs text-slate-400">Collateral Required</span>
              </div>
            </div>
          </div>

          {/* Interactive Flow Loop Mockup */}
          <div className="lg:col-span-5 relative" id="hero-interactive-loop">
            <div className="relative bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-2xl shadow-teal-900/10">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-teal-400"></div>
                  <span className="text-xs font-mono text-slate-300">FLOWBRIDGE REAL-TIME ENGINE</span>
                </div>
                <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest bg-teal-500/5 px-2 py-0.5 rounded border border-teal-500/10">ACTIVE DEMO</span>
              </div>

              {/* Loop Visualizer */}
              <div className="py-6 space-y-6">
                
                {/* Step 1: Payment Remittance */}
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold block text-white">Cross-Border Payment Inward</span>
                      <span className="text-[10px] text-slate-400">Nouveau Boutique (US) → Indoglow</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-emerald-400 block">+$4,500.00</span>
                    <span className="text-[9px] text-slate-500">₹3,78,900 Smart-Routed</span>
                  </div>
                </div>

                {/* Growth Link Arrow */}
                <div className="flex justify-center -my-3">
                  <div className="h-6 w-0.5 bg-gradient-to-b from-emerald-500 to-teal-400 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-teal-900/80 text-[8px] font-mono px-1.5 py-0.5 rounded text-teal-300 border border-teal-400/20">
                      Telemetry Sync
                    </div>
                  </div>
                </div>

                {/* Step 2: Underwriting Update */}
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold block text-white">FlowScore™ Calculation</span>
                      <span className="text-[10px] text-slate-400">Dynamic Transaction-Based Underwriting</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-teal-400 block">720 / 1000</span>
                    <span className="text-[9px] text-teal-400/80">Tier Status: GOLD</span>
                  </div>
                </div>

                {/* Growth Link Arrow */}
                <div className="flex justify-center -my-3">
                  <div className="h-6 w-0.5 bg-gradient-to-b from-teal-400 to-blue-500 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-teal-900/80 text-[8px] font-mono px-1.5 py-0.5 rounded text-teal-300 border border-teal-400/20">
                      Credit Boost
                    </div>
                  </div>
                </div>

                {/* Step 3: Available Capital */}
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                      <DollarSign className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold block text-white">Unlocked Borrowing Limit</span>
                      <span className="text-[10px] text-slate-400">Collateral-free Invoice Advances</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-blue-400 block">₹6,00,000</span>
                    <span className="text-[9px] text-slate-500">80% Advance Option Enabled</span>
                  </div>
                </div>

              </div>

              {/* Loop Explanation Footnote */}
              <div className="bg-teal-500/5 rounded-lg p-3 text-center border border-teal-500/10">
                <p className="text-[11px] text-teal-300">
                  Every international payment settled elevates your <strong>FlowScore™</strong>, instantly expanding your available credit limit for invoice draw-downs.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* The Growth Loop Process Section */}
      <section className="py-20 bg-slate-950 border-t border-b border-slate-800 px-6" id="growth-loop">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-teal-400 uppercase">Interactive Architecture</h2>
            <p className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              The FlowBridge Growth Loop
            </p>
            <p className="text-slate-400 text-sm">
              We replace obsolete collateral-based credit scoring with transaction-flow telemetry. Experience how your trade activities create non-stop expansion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 relative space-y-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 text-lg font-bold font-mono">
                01
              </div>
              <h3 className="text-base font-semibold text-white">1. Receive Payments</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Bill global buyers in USD, EUR, or GBP. Our API routes payments instantly into local INR bank accounts at market-leading live FX rates.
              </p>
              <div className="text-[10px] font-mono text-teal-400 bg-teal-500/5 px-2 py-1 rounded inline-block uppercase font-bold tracking-wider">
                Wise API Infrastructure
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 relative space-y-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 text-lg font-bold font-mono">
                02
              </div>
              <h3 className="text-base font-semibold text-white">2. Build FlowScore™</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our underwriting engine digests payment volume, frequency, and repeat buyer rates to compute your real-time risk profile (0-1000).
              </p>
              <div className="text-[10px] font-mono text-teal-400 bg-teal-500/5 px-2 py-1 rounded inline-block uppercase font-bold tracking-wider">
                Transaction Scoring Engine
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 relative space-y-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 text-lg font-bold font-mono">
                03
              </div>
              <h3 className="text-base font-semibold text-white">3. Unlock Capital</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                No real estate pledges needed. Get instant 80% advances on export invoices within seconds, with your credit limit dynamically tied to your FlowScore.
              </p>
              <div className="text-[10px] font-mono text-teal-400 bg-teal-500/5 px-2 py-1 rounded inline-block uppercase font-bold tracking-wider">
                Instant Invoice Advances
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 relative space-y-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 text-lg font-bold font-mono">
                04
              </div>
              <h3 className="text-base font-semibold text-white">4. Secure AI Mentoring</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Get context-aware treasury advice. Our Gemini AI Growth Mentor analyzes your telemetry to recommend FX hedging, cash flow strategies, and FEMA compliance guidelines.
              </p>
              <div className="text-[10px] font-mono text-teal-400 bg-teal-500/5 px-2 py-1 rounded inline-block uppercase font-bold tracking-wider">
                Gemini AI Treasury Advisor
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Feature Tab Selection Section */}
      <section className="py-20 max-w-7xl mx-auto px-6" id="features-tab">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-mono font-bold tracking-widest text-teal-400 uppercase">Product Deep Dive</h2>
            <p className="text-3xl font-bold tracking-tight text-white">
              An enterprise-grade operating system built for MSMEs
            </p>
            
            <div className="space-y-3 pt-4">
              
              <button 
                id="tab-btn-pay"
                onClick={() => setActiveTab('pay')}
                className={`w-full text-left p-4 rounded-xl border transition-all ${activeTab === 'pay' ? 'bg-slate-800 border-teal-500/40' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activeTab === 'pay' ? 'bg-teal-500/20 text-teal-400' : 'bg-slate-800 text-slate-400'}`}>
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white">FlowBridge Pay</span>
                    <span className="text-[10px] text-slate-400">Live FX Rates (₹84.20) and Smart Routing</span>
                  </div>
                </div>
              </button>

              <button 
                id="tab-btn-score"
                onClick={() => setActiveTab('score')}
                className={`w-full text-left p-4 rounded-xl border transition-all ${activeTab === 'score' ? 'bg-slate-800 border-teal-500/40' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activeTab === 'score' ? 'bg-teal-500/20 text-teal-400' : 'bg-slate-800 text-slate-400'}`}>
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white">FlowScore™ Engine</span>
                    <span className="text-[10px] text-slate-400">Collateral-Free Transaction-Based Scoring</span>
                  </div>
                </div>
              </button>

              <button 
                id="tab-btn-capital"
                onClick={() => setActiveTab('capital')}
                className={`w-full text-left p-4 rounded-xl border transition-all ${activeTab === 'capital' ? 'bg-slate-800 border-teal-500/40' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activeTab === 'capital' ? 'bg-teal-500/20 text-teal-400' : 'bg-slate-800 text-slate-400'}`}>
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white">Instant Capital Bridge</span>
                    <span className="text-[10px] text-slate-400">80% invoice advance offer in minutes</span>
                  </div>
                </div>
              </button>

              <button 
                id="tab-btn-ai"
                onClick={() => setActiveTab('ai')}
                className={`w-full text-left p-4 rounded-xl border transition-all ${activeTab === 'ai' ? 'bg-slate-800 border-teal-500/40' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activeTab === 'ai' ? 'bg-teal-500/20 text-teal-400' : 'bg-slate-800 text-slate-400'}`}>
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white">Gemini AI Growth Mentor</span>
                    <span className="text-[10px] text-slate-400">FEMA compliance & liquidity forecasting</span>
                  </div>
                </div>
              </button>

            </div>
          </div>

          {/* Interactive Screen Preview Tab Content */}
          <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 p-6 min-h-[380px] flex flex-col justify-between shadow-xl" id="tab-preview-content">
            {activeTab === 'pay' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-mono text-slate-300">Wise API & Smart Routing Status</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">FEMA Compliant Gateway</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Avoid paying bloated 3-4% SWIFT bank margins. Wire funds directly to global clients through our automated **Smart Routing Gateway**, which guarantees 1 USD = 84.20 INR FX rates and automatically schedules the required FEMA outward/inward documentation logs in seconds.
                </p>
                <div className="bg-slate-950 p-4 rounded-xl space-y-3 font-mono text-xs text-slate-300 border border-slate-800">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Live Converter</span>
                    <span className="text-teal-400">1 USD = 84.20 INR</span>
                  </div>
                  <div className="p-2.5 rounded bg-slate-900 border border-slate-800 flex justify-between">
                    <span>Export Remittance</span>
                    <span className="text-white">$5,000.00 USD</span>
                  </div>
                  <div className="p-2.5 rounded bg-slate-900 border border-slate-800 flex justify-between">
                    <span>Guaranteed Payout</span>
                    <span className="text-teal-400">₹4,21,000.00 INR</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'score' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-mono text-slate-300">FlowScore™ Underwriting Grid</span>
                  <span className="text-[10px] font-mono text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded">Real-time Telemetry</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Our core underwriting engine assigns you a **FlowScore** based on actual invoice history, payment frequency, and transaction volumes. Elevate your credit limits to ₹15,00,000 simply by routing your routine daily invoice transfers through FlowBridge.
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 bg-slate-950 rounded-lg text-center border border-slate-800">
                    <span className="block text-[10px] text-slate-400 uppercase">Volume (25%)</span>
                    <span className="text-sm font-bold text-white">₹15L+ Settled</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-lg text-center border border-slate-800">
                    <span className="block text-[10px] text-slate-400 uppercase">Frequency (20%)</span>
                    <span className="text-sm font-bold text-white">&gt;5 Remits/Mo</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-lg text-center border border-slate-800">
                    <span className="block text-[10px] text-slate-400 uppercase">Repeat Rate</span>
                    <span className="text-sm font-bold text-white">94% Retention</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'capital' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-mono text-slate-300">Invoice Advance Offer Matrix</span>
                  <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">No Collateral</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Outstanding international invoices are no longer locked cash. Upload standard PDF/JPG invoices, and our system will pre-approve an immediate **80% cash advance in INR** based on your credit tier. The remaining 20% buffer is remitted to you the second your overseas buyer settles.
                </p>
                <div className="bg-slate-950 p-4 rounded-xl space-y-3 text-xs border border-slate-800">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Export Invoice Face Value</span>
                    <span className="font-mono text-white">₹5,00,000</span>
                  </div>
                  <div className="flex justify-between items-center text-teal-400 font-bold border-t border-slate-800 pt-2 text-sm">
                    <span>Immediate Advance Cash</span>
                    <span className="font-mono">₹4,00,000 (80%)</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400 text-[10px]">
                    <span>Expected APR Fee</span>
                    <span className="font-mono">1.2% per 30 Days</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-mono text-slate-300">Gemini AI Trade Advisor</span>
                  <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded">Proactive Coaching</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Receive personalized, executive-level consulting powered securely by the Gemini 3.5 engine. Ask your advisor questions about cash health forecasting, drafting FEMA compliant inward remittance declaration letters, or optimizing your tax structures.
                </p>
                <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80 text-xs italic text-slate-300 space-y-1">
                  <span className="block text-[10px] text-teal-400 font-mono">FlowBridge AI Mentor</span>
                  "Arjun, based on your invoice backlog with Aura Living, receiving an 80% advance on invoice Aura_Living_USD_8200 resolves your expected liquidity crunch for next month's raw materials buy."
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
              <span>Dynamic state calculations active</span>
              <button 
                id="btn-tab-launch-workspace"
                onClick={onStart}
                className="text-teal-400 hover:text-teal-300 flex items-center gap-1 font-semibold"
              >
                Launch Workspace <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Testimonials Success Stories */}
      <section className="py-20 bg-slate-950 border-t border-slate-800 px-6" id="success-stories">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-xs font-mono font-bold tracking-widest text-teal-400 uppercase">Customer Testimonials</h2>
            <p className="text-3xl font-bold tracking-tight text-white">
              Sustaining real emerging market growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-slate-900 p-8 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-6">
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <div>
                    <span className="block text-xs font-bold text-white">{t.author}</span>
                    <span className="block text-[10px] text-slate-400">{t.role}</span>
                  </div>
                  <span className="text-[10px] font-mono text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20 font-bold">
                    {t.score}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Core Call to Action */}
          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 md:p-12 text-center space-y-6 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Bridge your export capital gap today.
            </h3>
            <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              Join thousands of emerging market exporters building non-collateralized trust scores with FlowBridge. Set up your digital KYC, Aadhaar, and GST link in under 2 minutes.
            </p>
            <div className="pt-2">
              <button
                id="cta-btn-launch"
                onClick={onStart}
                className="px-8 py-4 text-xs font-black bg-white hover:bg-teal-400 text-slate-950 hover:text-slate-950 rounded-xl shadow-lg transition-all duration-300 uppercase tracking-widest flex items-center justify-center gap-2 mx-auto"
              >
                Access Underwriting Portal <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Elegant minimalist footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <p>© 2026 FlowBridge Financial. Built securely on real-time transaction underwriting.</p>
        <p className="mt-1 text-[10px] text-slate-600">Simulating RBI FEMA-compliant routing, Wise API channels, and Gemini-based cash consulting.</p>
      </footer>

    </div>
  );
}
