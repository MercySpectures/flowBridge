import React, { useState } from "react";
import { ArrowRightLeft, Globe, Send, ShieldCheck, Clock, TrendingUp, AlertCircle, Info, RefreshCw } from "lucide-react";
import { Transaction } from "../types";

interface FlowBridgePayProps {
  transactions: Transaction[];
  onInitiatePayment: (payment: {
    amount: number;
    currency: 'USD' | 'INR' | 'EUR' | 'GBP';
    sender: string;
    receiver: string;
  }) => void;
  isSubmitting: boolean;
  businessName: string;
}

export default function FlowBridgePay({ transactions, onInitiatePayment, isSubmitting, businessName }: FlowBridgePayProps) {
  const [usdAmount, setUsdAmount] = useState<string>("5000");
  const [sender, setSender] = useState("");
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'GBP'>('USD');
  const fxRate = 84.20; // 1 USD = 84.20 INR
  const eurRate = 90.50; // 1 EUR = 90.50 INR
  const gbpRate = 106.80; // 1 GBP = 106.80 INR

  const getRate = () => {
    if (currency === 'EUR') return eurRate;
    if (currency === 'GBP') return gbpRate;
    return fxRate;
  };

  const calculatedInr = Math.round(Number(usdAmount || 0) * getRate());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usdAmount || Number(usdAmount) <= 0) {
      alert("Please enter a valid transfer amount.");
      return;
    }
    onInitiatePayment({
      amount: Number(usdAmount),
      currency: currency,
      sender: sender.trim() || "Overseas Retailer LLC",
      receiver: businessName
    });
    setSender("");
  };

  return (
    <div className="space-y-8 animate-fadeIn" id="pay-panel-root">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">FlowBridge Pay™</h1>
          <p className="text-xs text-slate-400">Wise API-integrated cross-border invoicing and smart routing gateway.</p>
        </div>
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono">
          <Globe className="w-4 h-4 text-teal-400 animate-spin-slow" />
          Live Channel: Wise API Gateway & SCB Node Connected
        </div>
      </div>

      {/* Grid: Left - FX Calculator & Initiator Form | Right - Smart Routing Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Hand: Inward Payment & FX */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* FX Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-teal-400" /> Smart FX Inward Converter
            </h3>
            
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Interbank Exchange Rate</span>
                <span className="text-teal-400">1 {currency} = ₹{getRate().toFixed(2)} INR</span>
              </div>

              {/* Input Form */}
              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1.5 uppercase">Overseas Remittance Amount</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={usdAmount}
                      onChange={(e) => setUsdAmount(e.target.value)}
                      placeholder="5000"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 focus:outline-none rounded-xl pl-4 pr-16 py-3 text-sm text-white font-semibold font-mono"
                    />
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value as any)}
                      className="absolute right-2 top-2 bg-slate-900 border border-slate-800 text-xs font-bold text-teal-400 rounded-lg px-2 py-1 focus:outline-none"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div>
                      <span className="block text-[9px] text-slate-500 uppercase">Guaranteed INR Value</span>
                      <span className="text-base font-bold text-white font-mono">₹{calculatedInr.toLocaleString()}</span>
                    </div>
                    <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/10">Wise Rate Locked</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Generator / Custom Remitter Sim */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Send className="w-4 h-4 text-teal-400" /> Simulate Inward Remittance
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Add a mockup payment from your global buyer to test the automated <strong>Smart-Routing settlement and FlowScore™ loop</strong>.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 uppercase">Buyer Name (Overseas Remitter)</label>
                <input
                  type="text"
                  placeholder="e.g. Nouveau Boutique LLC (US)"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 focus:outline-none rounded-xl px-4 py-3 text-xs text-white"
                />
              </div>

              <div>
                <button
                  type="submit"
                  id="btn-simulate-payment"
                  disabled={isSubmitting || !usdAmount}
                  className="w-full py-3.5 bg-white hover:bg-teal-400 hover:text-slate-950 text-slate-950 disabled:bg-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Processing Smart Routes..." : "Initiate Inward Transfer"}
                </button>
              </div>
            </form>

            <div className="p-3 bg-teal-500/5 rounded-xl border border-teal-500/10 flex gap-2">
              <Info className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-teal-300">
                <strong>Growth Loop Action:</strong> Simulating a transfer creates an 'Initiated' payment. It settles within 10 seconds, immediately increasing your score, available credit, and sandbox balance.
              </p>
            </div>
          </div>

        </div>

        {/* Right Hand: Smart Routing Tracker */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Live Inward Payment Log & FEMA status</h3>
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <RefreshCw className="w-3 h-3 animate-spin text-teal-400" /> Auto-syncing
              </span>
            </div>

            {transactions.length === 0 ? (
              <div className="py-12 text-center text-slate-500 space-y-2 border border-dashed border-slate-800 rounded-xl">
                <Clock className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="text-xs">No transactions in current session.</p>
                <p className="text-[10px] text-slate-600">Simulate an inward remittance above to start live tracking.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {transactions.map((tx) => (
                  <div key={tx.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3 relative overflow-hidden">
                    
                    {/* Status Top border line indicator */}
                    <div className={`absolute top-0 left-0 right-0 h-1 ${
                      tx.status === 'Settled' ? 'bg-emerald-500' :
                      tx.status === 'Processing' ? 'bg-amber-500' : 'bg-teal-500'
                    }`} />

                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-bold text-white block">{tx.sender}</span>
                        <span className="text-[10px] text-slate-400 block font-mono">{tx.id} • {new Date(tx.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-emerald-400 block font-mono">
                          +{tx.currency} {tx.amount.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-mono">₹{tx.inrEquivalent.toLocaleString()} INR</span>
                      </div>
                    </div>

                    {/* Step Tracker */}
                    <div className="pt-2">
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1 text-slate-400">
                        <span>Smart Routing Pipeline</span>
                        <span className="font-bold text-teal-400">{tx.routingType}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1">
                        
                        <div className={`h-1.5 rounded-full ${
                          tx.status === 'Initiated' || tx.status === 'Processing' || tx.status === 'Settled' 
                            ? 'bg-teal-400' : 'bg-slate-800'
                        }`} />

                        <div className={`h-1.5 rounded-full ${
                          tx.status === 'Processing' || tx.status === 'Settled' 
                            ? 'bg-amber-400' : 'bg-slate-800'
                        }`} />

                        <div className={`h-1.5 rounded-full ${
                          tx.status === 'Settled' ? 'bg-emerald-500' : 'bg-slate-800'
                        }`} />

                      </div>
                      <div className="flex justify-between text-[9px] font-mono mt-1 text-slate-500">
                        <span className={tx.status === 'Initiated' ? 'text-teal-400 font-bold' : ''}>1. Wise Inward IP</span>
                        <span className={tx.status === 'Processing' ? 'text-amber-400 font-bold' : ''}>2. RBI FEMA Handshake</span>
                        <span className={tx.status === 'Settled' ? 'text-emerald-400 font-bold' : ''}>3. Settled (INR Bank)</span>
                      </div>
                    </div>

                    {/* FEMA Compliance Box */}
                    {tx.status === 'Processing' && (
                      <div className="mt-2 p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg flex items-center gap-1.5 text-[10px] text-amber-300">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>FEMA regulatory check: Matching buyer contract hash against GST declaration...</span>
                      </div>
                    )}

                    {tx.status === 'Settled' && (
                      <div className="mt-2 p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center gap-1.5 text-[10px] text-emerald-300">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>FIRC (Foreign Inward Remittance Certificate) issued. Settle complete.</span>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
