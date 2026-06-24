import React, { useState, useEffect } from "react";
import { User, Transaction, Invoice } from "./types";
import LandingPage from "./components/LandingPage";
import Onboarding from "./components/Onboarding";
import FlowBridgePay from "./components/FlowBridgePay";
import FlowScoreEngine from "./components/FlowScoreEngine";
import CapitalBridge from "./components/CapitalBridge";
import AiGrowthAssistant from "./components/AiGrowthAssistant";

import { 
  Globe, Award, DollarSign, Bot, LayoutDashboard, 
  RefreshCw, LogOut, FileText, ChevronRight, User as UserIcon,
  AlertCircle, ShieldCheck
} from "lucide-react";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'onboarding' | 'dashboard'>('landing');
  const [activeTab, setActiveTab] = useState<'overview' | 'pay' | 'score' | 'capital' | 'ai'>('overview');
  
  // App States
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync state with the backend
  const fetchSession = async () => {
    try {
      const res = await fetch("/api/session");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setTransactions(data.transactions);
        setInvoices(data.invoices);
        
        // If they already have a registered business, drop them in the workspace
        if (data.user && data.user.kycStatus === "Verified" && currentScreen === 'onboarding') {
          setCurrentScreen('dashboard');
        }
      }
    } catch (err) {
      console.error("Failed to sync session with Express server:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSession();
    // Start continuous fast-polling so status updates (e.g. Initiated -> Settled) refresh automatically in the UI!
    const interval = setInterval(fetchSession, 4000);
    return () => clearInterval(interval);
  }, [currentScreen]);

  // Actions
  const handleStartOnboarding = () => {
    setCurrentScreen('onboarding');
  };

  const handleDemoSandbox = async () => {
    // Jump straight into the dashboard with our preloaded IndoGlow mock data
    setLoading(true);
    await fetchSession();
    setCurrentScreen('dashboard');
  };

  const handleOnboardingComplete = async (onboardData: {
    businessName: string;
    ownerName: string;
    country: string;
    gstNumber: string;
    aadhaarNumber: string;
  }) => {
    setLoading(true);
    try {
      const res = await fetch("/api/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(onboardData)
      });
      if (res.ok) {
        await fetchSession();
        setCurrentScreen('dashboard');
        setActiveTab('overview');
      }
    } catch (err) {
      console.error("Onboarding failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleInitiatePayment = async (payment: {
    amount: number;
    currency: 'USD' | 'INR' | 'EUR' | 'GBP';
    sender: string;
    receiver: string;
  }) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payment)
      });
      if (res.ok) {
        await fetchSession();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUploadInvoice = async (invoice: {
    fileName: string;
    buyerName: string;
    faceValue: number;
  }) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/invoice/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(invoice)
      });
      if (res.ok) {
        await fetchSession();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDrawAdvance = async (invoiceId: string) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/invoice/advance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId })
      });
      if (res.ok) {
        await fetchSession();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to draw advance.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRepayInvoice = async (invoiceId: string) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/invoice/repay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId })
      });
      if (res.ok) {
        await fetchSession();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAccount = async () => {
    if (confirm("Are you sure you want to reset your sandbox account? This will clear all transactions and invoices.")) {
      setLoading(true);
      try {
        const res = await fetch("/api/auth/reset", { method: "POST" });
        if (res.ok) {
          await fetchSession();
          setCurrentScreen('onboarding');
          setActiveTab('overview');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4 font-sans text-gray-200">
        <div className="w-12 h-12 border-4 border-teal-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-semibold tracking-wide font-mono text-teal-400">CONNECTING TO FLOWBRIDGE FINOS...</p>
      </div>
    );
  }

  // Route Views
  if (currentScreen === 'landing') {
    return <LandingPage onStart={handleStartOnboarding} onExploreDemo={handleDemoSandbox} />;
  }

  if (currentScreen === 'onboarding' || !user || user.kycStatus === "Uninitiated") {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 font-sans flex flex-col md:flex-row relative" id="dashboard-app-root">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-5 flex flex-col justify-between" id="dashboard-sidebar">
        <div className="space-y-8">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-400 to-teal-600 flex items-center justify-center">
              <span className="text-slate-950 font-black text-base">F</span>
            </div>
            <div>
              <span className="text-xl font-black tracking-tighter text-teal-400">FLOW<span className="text-white">BRIDGE</span></span>
              <span className="text-[9px] block text-teal-400/80 font-mono tracking-widest uppercase font-bold">Global MSME FinOS</span>
            </div>
          </div>

          {/* User Widget */}
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                <UserIcon className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <span className="block text-xs font-bold text-white truncate">{user.businessName || "Registered Trade"}</span>
                <span className="block text-[9px] text-slate-400 font-mono tracking-wider">{user.ownerName}</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono border-t border-slate-800 pt-1.5 mt-1">
              <span className="text-slate-500">Tier:</span>
              <span className="text-teal-400 font-bold uppercase">{user.tier}</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            <span className="block text-[9px] text-slate-500 uppercase tracking-widest font-mono mb-2">Workspace Modules</span>
            
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${activeTab === 'overview' ? 'bg-slate-950 text-teal-400 border border-slate-800' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-950/40'}`}
            >
              <span className="flex items-center gap-2.5">
                <LayoutDashboard className="w-4 h-4" /> Dashboard Overview
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-65" />
            </button>

            <button
              onClick={() => setActiveTab('pay')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${activeTab === 'pay' ? 'bg-slate-950 text-teal-400 border border-slate-800' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-950/40'}`}
            >
              <span className="flex items-center gap-2.5">
                <Globe className="w-4 h-4" /> Smart settlements
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-65" />
            </button>

            <button
              onClick={() => setActiveTab('score')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${activeTab === 'score' ? 'bg-slate-950 text-teal-400 border border-slate-800' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-950/40'}`}
            >
              <span className="flex items-center gap-2.5">
                <Award className="w-4 h-4" /> FlowScore™ Underwriter
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-65" />
            </button>

            <button
              onClick={() => setActiveTab('capital')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${activeTab === 'capital' ? 'bg-slate-950 text-teal-400 border border-slate-800' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-950/40'}`}
            >
              <span className="flex items-center gap-2.5">
                <DollarSign className="w-4 h-4" /> Capital Bridge
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-65" />
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${activeTab === 'ai' ? 'bg-slate-950 text-teal-400 border border-slate-800' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-950/40'}`}
            >
              <span className="flex items-center gap-2.5">
                <Bot className="w-4 h-4" /> Treasury AI Mentor
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-65" />
            </button>

          </nav>
        </div>

        {/* Footer actions */}
        <div className="pt-6 border-t border-slate-800 space-y-2 mt-6">
          <button
            onClick={handleResetAccount}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl text-[10px] font-mono text-slate-400 hover:text-white transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5 text-teal-400" /> Reset Sandbox Database
          </button>
          
          <button
            onClick={() => setCurrentScreen('landing')}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl text-[10px] font-mono text-red-400 hover:text-red-300 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" /> Back to Landing Page
          </button>
        </div>

      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-1 p-6 md:p-8 lg:p-10 overflow-y-auto min-h-screen space-y-8" id="dashboard-main-content">
        
        {/* Dynamic Workspace Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-lg">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-mono font-semibold text-slate-300">RBI FEMA Compliance Ledger Secured</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <div>
              <span className="text-slate-500 mr-1.5">Free balance:</span>
              <span className="text-white font-bold">₹{user.balance.toLocaleString()} INR</span>
            </div>
            <div className="w-px h-4 bg-slate-800"></div>
            <div>
              <span className="text-slate-500 mr-1.5">FlowScore:</span>
              <span className="text-teal-400 font-bold">{user.flowScore}/1000</span>
            </div>
            <div className="w-px h-4 bg-slate-800"></div>
            <div>
              <span className="text-slate-500 mr-1.5">Available Limit:</span>
              <span className="text-blue-400 font-bold">₹{user.availableLimit.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Tab Switching Router */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn" id="overview-tab">
            
            {/* Row 1: KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block">FlowScore™ rating</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-teal-400 font-mono">{user.flowScore}</span>
                  <span className="text-xs text-teal-400 font-bold uppercase">{user.tier}</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-teal-400 h-full rounded-full transition-all duration-500" style={{ width: `${(user.flowScore / 1000) * 100}%` }}></div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block">Virtual Cash balance</span>
                <span className="text-3xl font-black text-white block font-mono">₹{user.balance.toLocaleString()}</span>
                <span className="text-[10px] text-emerald-400 font-mono block">Deposits ready for payout</span>
              </div>

              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block">Capital credit Limit</span>
                <span className="text-3xl font-black text-blue-400 block font-mono">₹{user.maxLimit.toLocaleString()}</span>
                <span className="text-[10px] text-slate-400 font-mono block">₹{user.availableLimit.toLocaleString()} Available</span>
              </div>

              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block">drawn invoice debt</span>
                <span className="text-3xl font-black text-amber-500 block font-mono">₹{user.totalAdvances.toLocaleString()}</span>
                <span className="text-[10px] text-slate-400 font-mono block">Interest-Free Advances</span>
              </div>

            </div>

            {/* Row 2: Underwriting explanation + Recent Invoices quick dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Underwriting Loop Card */}
              <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-white">FlowBridge Active Underwriting Loop</h3>
                  <p className="text-xs text-slate-400 mt-1">Settle trade transactions to lift your underwriting parameters in real-time.</p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-white block">Digital Identity KYC Complete</span>
                      <p className="text-[10px] text-slate-400">GST certificate & Aadhaar links are securely logged on the sandbox ledger.</p>
                    </div>
                    <span className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full font-bold">
                      VERIFIED
                    </span>
                  </div>

                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-white block">Active Invoice Pipeline</span>
                      <p className="text-[10px] text-slate-400">Total of {invoices.length} invoices registered. {invoices.filter(i => i.status === "Advanced").length} currently financed.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('capital')}
                      className="text-xs text-teal-400 hover:text-teal-300 font-bold"
                    >
                      View Portfolio →
                    </button>
                  </div>

                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-880 flex justify-between items-center">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-white block">Smart Routing Channel Health</span>
                      <p className="text-[10px] text-slate-400">{transactions.filter(t => t.status === "Settled").length} transactions settled successfully. {transactions.filter(t => t.status !== "Settled").length} in pipeline.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('pay')}
                      className="text-xs text-teal-400 hover:text-teal-300 font-bold"
                    >
                      Route Payments →
                    </button>
                  </div>
                </div>

                {/* Growth loop explanation banner */}
                <div className="bg-teal-500/5 rounded-xl p-4 border border-teal-500/10 flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-teal-300 block">The Growth Loop is active!</span>
                    <p className="text-[11px] text-teal-400 leading-relaxed mt-0.5">
                      Routing inward payments via <strong>FlowBridge Pay</strong> deposits funds directly to your virtual balance while raising your <strong>FlowScore™</strong>, allowing you to draw larger advances from the <strong>Capital Bridge</strong>!
                    </p>
                  </div>
                </div>

              </div>

              {/* Quick AI Mentor overview / advice */}
              <div className="lg:col-span-5 bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <Bot className="w-4 h-4 text-teal-400 animate-pulse" /> AI Treasury Advisor Telemetry
                  </h3>
                  <p className="text-[11px] text-slate-400 font-medium">Live summary of cash liquidity health and FEMA compliance alerts.</p>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3 flex-1 flex flex-col justify-center">
                  <span className="text-[10px] font-mono text-teal-400 tracking-widest block uppercase font-bold">Treasury Mentor Recommendation</span>
                  <p className="text-xs text-slate-300 italic leading-relaxed">
                    "Arjun, your current FlowScore is <strong>{user.flowScore}</strong>. Since you have ₹{user.availableLimit.toLocaleString()} in available credit lines, advancing the newly approved invoice of ₹2,69,440 with Vogue Retailers is highly recommended to offset raw textile procurement fees due next week."
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('ai')}
                  className="w-full py-3 bg-white hover:bg-teal-400 hover:text-slate-950 text-slate-950 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-1.5"
                >
                  Consult AI Mentor <Bot className="w-3.5 h-3.5" />
                </button>

              </div>

            </div>

          </div>
        )}

        {activeTab === 'pay' && (
          <FlowBridgePay 
            transactions={transactions} 
            onInitiatePayment={handleInitiatePayment}
            isSubmitting={isSubmitting}
            businessName={user.businessName}
          />
        )}

        {activeTab === 'score' && (
          <FlowScoreEngine 
            user={user} 
            transactionsCount={transactions.length}
          />
        )}

        {activeTab === 'capital' && (
          <CapitalBridge 
            invoices={invoices} 
            user={user}
            onUploadInvoice={handleUploadInvoice}
            onDrawAdvance={handleDrawAdvance}
            onRepayInvoice={handleRepayInvoice}
            isSubmitting={isSubmitting}
          />
        )}

        {activeTab === 'ai' && (
          <AiGrowthAssistant 
            user={user} 
            transactions={transactions}
            invoices={invoices}
          />
        )}

      </main>

    </div>
  );
}
