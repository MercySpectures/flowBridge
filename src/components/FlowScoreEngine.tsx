import React, { useState, useEffect } from "react";
import { Award, ShieldAlert, Sparkles, Sliders, TrendingUp, HelpCircle, ArrowRight, ShieldCheck, DollarSign } from "lucide-react";
import { User } from "../types";

interface FlowScoreEngineProps {
  user: User;
  transactionsCount: number;
  onUpdateScoreParams?: (volume: number, frequency: number, repeatRate: number) => void;
}

export default function FlowScoreEngine({ user, transactionsCount }: FlowScoreEngineProps) {
  // Simulator Local States
  const [simVolume, setSimVolume] = useState<number>(300000); // 3L
  const [simFrequency, setSimFrequency] = useState<number>(3); // 3 transactions
  const [simRepeatRate, setSimRepeatRate] = useState<number>(60); // 60% repeat buyers
  const [simKyc, setSimKyc] = useState<boolean>(user.kycStatus === "Verified");

  // Computed simulated score
  const [simScore, setSimScore] = useState<number>(user.flowScore);

  useEffect(() => {
    // Math to compute simulated score
    const baseScore = 450;
    
    // 1. Volume (Max 250 points)
    const volumeContrib = Math.min(250, Math.floor((simVolume / 1500000) * 250));
    
    // 2. Frequency (Max 200 points)
    const freqContrib = Math.min(200, simFrequency * 50);

    // 3. Repeat buyer rate (Max 150 points)
    const repeatContrib = Math.min(150, Math.floor((simRepeatRate / 100) * 150));

    // 4. KYC (100 points)
    const kycContrib = simKyc ? 100 : 0;

    const totalSimScore = Math.min(1000, Math.max(300, baseScore + volumeContrib + freqContrib + repeatContrib + kycContrib));
    setSimScore(totalSimScore);
  }, [simVolume, simFrequency, simRepeatRate, simKyc]);

  const simMaxLimit = simScore * 1000; // 1 FlowScore = ₹1000 INR Limit

  // Determine Sim Tier
  const getSimTier = (score: number) => {
    if (score >= 850) return { name: "Platinum", color: "text-purple-400 bg-purple-500/10 border-purple-500/30" };
    if (score >= 700) return { name: "Gold", color: "text-amber-400 bg-amber-500/10 border-amber-500/30" };
    if (score >= 550) return { name: "Silver", color: "text-slate-300 bg-slate-500/10 border-slate-500/30" };
    return { name: "Building", color: "text-teal-400 bg-teal-500/10 border-teal-500/30" };
  };

  const simTier = getSimTier(simScore);
  const currentTier = getSimTier(user.flowScore);

  // SVG Gauge Calculations
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (user.flowScore / 1000) * circumference;
  const simStrokeDashoffset = circumference - (simScore / 1000) * circumference;

  return (
    <div className="space-y-8 animate-fadeIn" id="score-panel-root">
      
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">FlowScore™ Underwriting Engine</h1>
        <p className="text-xs text-slate-400">Dynamic transaction-based scoring replacing archaic brick-and-mortar credit logs.</p>
      </div>

      {/* Grid: Gauge Overview & Underwriting Score Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Gauge and Current Metrics */}
        <div className="lg:col-span-4 bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col items-center justify-between space-y-6">
          <h3 className="text-xs font-mono tracking-widest uppercase text-slate-400 font-bold self-start">Active Score Status</h3>

          {/* SVG Gauge */}
          <div className="relative w-44 h-44 flex items-center justify-center">
            
            {/* Background Circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="88"
                cy="88"
                r={radius}
                className="stroke-slate-900 fill-transparent"
                strokeWidth="12"
              />
              {/* Active Score Arc */}
              <circle
                cx="88"
                cy="88"
                r={radius}
                className="stroke-teal-400 fill-transparent transition-all duration-1000"
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>

            {/* Score Center Text */}
            <div className="absolute text-center space-y-0.5">
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500">FlowScore™</span>
              <span className="block text-4xl font-black text-white font-mono leading-none">{user.flowScore}</span>
              <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${currentTier.color}`}>
                {currentTier.name} Tier
              </span>
            </div>
          </div>

          {/* Core Metrics Box */}
          <div className="w-full space-y-3 font-mono text-[11px] pt-4 border-t border-slate-800">
            <div className="flex justify-between">
              <span className="text-slate-500">Uncollateralized Limit</span>
              <span className="text-white font-bold">₹{user.maxLimit.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Active Inward Remittances</span>
              <span className="text-teal-400 font-bold">{transactionsCount} settled</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">KYC Status Hash</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Checked
              </span>
            </div>
          </div>

          {/* Informational warning */}
          <div className="w-full p-3 bg-teal-500/5 rounded-xl border border-teal-500/10 text-[10px] text-teal-300 leading-relaxed text-center">
            Your FlowScore is updated instantly as overseas buyers clear your export invoices.
          </div>

        </div>

        {/* Right Column: Score Simulator Tool */}
        <div className="lg:col-span-8 bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-teal-400" /> Underwriting Simulator & Growth Loop
              </h3>
              <p className="text-xs text-slate-400">Drag sliders to forecast how increasing exports expands your collateral-free capital lines.</p>
            </div>
            <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest bg-teal-500/10 border border-teal-500/20 px-2 py-0.5 rounded">Predictive Engine</span>
          </div>

          <div className="space-y-6">
            
            {/* Volume Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-medium">Monthly Export Volume (Wise telemetry)</span>
                <span className="font-mono text-teal-400 font-bold">₹{simVolume.toLocaleString()} INR</span>
              </div>
              <input
                type="range"
                min={25000}
                max={1500000}
                step={25000}
                value={simVolume}
                onChange={(e) => setSimVolume(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer h-1.5 bg-slate-900 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>₹25,000</span>
                <span>₹7,50,000</span>
                <span>₹15,00,000+</span>
              </div>
            </div>

            {/* Frequency Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-medium">Monthly Settled Payment Inflow Count</span>
                <span className="font-mono text-teal-400 font-bold">{simFrequency} transfers</span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                value={simFrequency}
                onChange={(e) => setSimFrequency(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer h-1.5 bg-slate-900 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0 payments</span>
                <span>2 payments</span>
                <span>5+ payments</span>
              </div>
            </div>

            {/* Repeat Buyer Rate */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-medium">Repeat Buyer Retention Index</span>
                <span className="font-mono text-teal-400 font-bold">{simRepeatRate}% Repeat Orders</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={5}
                value={simRepeatRate}
                onChange={(e) => setSimRepeatRate(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer h-1.5 bg-slate-900 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>10% (Transactional)</span>
                <span>50% (Balanced)</span>
                <span>100% (Subscribed Flow)</span>
              </div>
            </div>

          </div>

          {/* Dynamic Outcomes Box */}
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 uppercase block font-mono">Simulated FlowScore</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-white font-mono">{simScore}</span>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${simTier.color}`}>
                  {simTier.name}
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 uppercase block font-mono">Projected Credit Limit</span>
              <span className="text-2xl font-black text-teal-400 font-mono">₹{simMaxLimit.toLocaleString()}</span>
            </div>

            <div className="flex items-center md:justify-end">
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-400 bg-teal-500/5 hover:bg-teal-500/10 px-3 py-2 rounded-lg border border-teal-500/10">
                Unlock limits in sandbox <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Educational FAQ Breakdown */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-teal-400" /> How is my FlowScore computed?
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs text-slate-300">
          <div className="space-y-1 p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-teal-400 font-bold block">1. Transacted Volume (25%)</span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Total volume routed via Wise API. Higher cumulative export sums trigger larger uncollateralized limit tiers.
            </p>
          </div>
          <div className="space-y-1 p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-teal-400 font-bold block">2. Frequency Consistency (20%)</span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Consistently routing transactions monthly verifies active business trading, reducing credit risk markers.
            </p>
          </div>
          <div className="space-y-1 p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-teal-400 font-bold block">3. Buyer Health (15%)</span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Having creditworthy repeat global buyers represents a diversified export portfolio, boosting safety multipliers.
            </p>
          </div>
          <div className="space-y-1 p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-teal-400 font-bold block">4. Identity & KYC (10%)</span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Verified Aadhaar and GST registration structures secure immediate trust point additions (+100).
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
