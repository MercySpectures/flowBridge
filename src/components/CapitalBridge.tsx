import React, { useState, useRef } from "react";
import { Upload, FileText, CheckCircle2, DollarSign, Clock, ArrowUpRight, HelpCircle, RefreshCw, AlertCircle } from "lucide-react";
import { Invoice, User } from "../types";

interface CapitalBridgeProps {
  invoices: Invoice[];
  user: User;
  onUploadInvoice: (invoice: {
    fileName: string;
    buyerName: string;
    faceValue: number;
  }) => void;
  onDrawAdvance: (invoiceId: string) => void;
  onRepayInvoice: (invoiceId: string) => void;
  isSubmitting: boolean;
}

export default function CapitalBridge({ invoices, user, onUploadInvoice, onDrawAdvance, onRepayInvoice, isSubmitting }: CapitalBridgeProps) {
  const [buyerName, setBuyerName] = useState("");
  const [faceValue, setFaceValue] = useState("250000"); // Default 2.5L
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"empty" | "loading" | "done">("empty");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      setFile(droppedFile);
      setUploadStatus("loading");
      setTimeout(() => {
        setUploadStatus("done");
      }, 1200);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setUploadStatus("loading");
      setTimeout(() => {
        setUploadStatus("done");
      }, 1200);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleManualUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faceValue || Number(faceValue) <= 0) {
      alert("Please enter a valid invoice value.");
      return;
    }
    const finalBuyer = buyerName.trim() || "Global Retail Group Inc";
    const finalFileName = file ? file.name : `${finalBuyer.replace(/\s+/g, '_')}_invoice_sealed.pdf`;

    onUploadInvoice({
      fileName: finalFileName,
      buyerName: finalBuyer,
      faceValue: Number(faceValue)
    });

    // Reset Form
    setBuyerName("");
    setFile(null);
    setUploadStatus("empty");
  };

  const loadPresetInvoice = (preset: { buyer: string; value: number }) => {
    onUploadInvoice({
      fileName: `${preset.buyer.replace(/\s+/g, '_')}_USD_Invoice.pdf`,
      buyerName: preset.buyer,
      faceValue: preset.value
    });
  };

  // Calculations for active invoice state
  const activeAdvancesCount = invoices.filter(i => i.status === "Advanced").length;
  const pendingAdvancesCount = invoices.filter(i => i.status === "Approved").length;

  return (
    <div className="space-y-8 animate-fadeIn" id="capital-panel-root">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Instant Working Capital Bridge</h1>
          <p className="text-xs text-slate-400">Unlock interest-free 80% advances on export invoices within seconds.</p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300">
          <DollarSign className="w-4 h-4 text-teal-400" />
          Available Limit: <span className="font-mono text-teal-400 font-bold ml-1">₹{user.availableLimit.toLocaleString()}</span>
        </div>
      </div>

      {/* Grid Layout: Left Upload | Right Invoice Portfolio List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Upload Panel & Advance Offers Calculator */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Upload className="w-4 h-4 text-teal-400" /> Invoice OCR & Digitizer Upload
            </h3>

            {/* Drag & Drop File Container */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerFileSelect}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                isDragging ? "border-teal-400 bg-teal-500/5" : "border-slate-800 hover:border-slate-700 bg-slate-950/50"
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.png,.jpg,.jpeg"
              />

              {uploadStatus === "empty" && (
                <div className="space-y-1.5">
                  <FileText className="w-8 h-8 text-slate-500 mx-auto" />
                  <p className="text-xs text-slate-300">
                    <span className="text-teal-400 font-semibold">Drop export invoice PDF</span> here or browse
                  </p>
                  <p className="text-[9px] text-slate-500">Wise / FEMA ledger format supported</p>
                </div>
              )}

              {uploadStatus === "loading" && (
                <div className="space-y-3">
                  <div className="w-6 h-6 border-2 border-teal-400 border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs text-slate-400">Parsing buyer telemetry from PDF...</p>
                </div>
              )}

              {uploadStatus === "done" && (
                <div className="space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-teal-400 mx-auto" />
                  <p className="text-xs text-slate-200 font-semibold">{file?.name || "export_invoice_final.pdf"}</p>
                  <p className="text-[10px] text-teal-500 font-mono">Telemetry verified successfully</p>
                </div>
              )}
            </div>

            {/* Form Fields for Invoice Details */}
            <form onSubmit={handleManualUpload} className="space-y-4 pt-2">
              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 uppercase">Buyer Business Name</label>
                <input
                  type="text"
                  placeholder="e.g. Aura Living Inc (US)"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 focus:outline-none rounded-xl px-4 py-3 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 uppercase">Invoice Face Value (INR Equivalent)</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-xs font-bold text-slate-500">₹</span>
                  <input
                    type="number"
                    value={faceValue}
                    onChange={(e) => setFaceValue(e.target.value)}
                    placeholder="250000"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 focus:outline-none rounded-xl pl-8 pr-4 py-3 text-xs text-white font-mono"
                  />
                </div>
              </div>

              {/* Dynamic offer calculation helper */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[10px] space-y-1.5">
                <div className="flex justify-between text-slate-500">
                  <span>Financing Percentage</span>
                  <span className="text-white">80% (FlowScore Underwritten)</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Projected Advance Cash</span>
                  <span className="text-teal-400 font-bold">₹{Math.round(Number(faceValue || 0) * 0.8).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Interest-Free Fee</span>
                  <span className="text-white">2% Platform reserve commission</span>
                </div>
              </div>

              <button
                type="submit"
                id="btn-submit-invoice"
                className="w-full py-3.5 bg-white hover:bg-teal-400 hover:text-slate-950 text-slate-950 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1.5"
              >
                Submit Invoice & Generate Offer
              </button>
            </form>

          </div>

          {/* Quick Sandbox Presets */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest font-bold text-slate-400">Sandbox Preset Invoices</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => loadPresetInvoice({ buyer: "Vogue Retailers (UK)", value: 269440 })}
                className="p-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-lg text-left transition-all"
              >
                <span className="block font-bold text-white text-[10px]">Vogue Retailers</span>
                <span className="text-[10px] text-teal-400">₹2.69L face value</span>
              </button>
              <button
                onClick={() => loadPresetInvoice({ buyer: "Global Logistics Corp", value: 500000 })}
                className="p-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-lg text-left transition-all"
              >
                <span className="block font-bold text-white text-[10px]">Global Logistics</span>
                <span className="text-[10px] text-teal-400">₹5.00L face value</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Active Credit Line & Invoice Advance Records */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 text-center">
              <span className="block text-[10px] font-mono text-slate-400 uppercase">Total Limit</span>
              <span className="text-sm font-bold text-white font-mono">₹{user.maxLimit.toLocaleString()}</span>
            </div>
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 text-center">
              <span className="block text-[10px] font-mono text-slate-400 uppercase">Available</span>
              <span className="text-sm font-bold text-teal-400 font-mono">₹{user.availableLimit.toLocaleString()}</span>
            </div>
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 text-center">
              <span className="block text-[10px] font-mono text-slate-400 uppercase">Active Advances</span>
              <span className="text-sm font-bold text-amber-400 font-mono">₹{user.totalAdvances.toLocaleString()}</span>
            </div>
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 text-center">
              <span className="block text-[10px] font-mono text-slate-400 uppercase">Pre-Approved</span>
              <span className="text-sm font-bold text-blue-400 font-mono">{pendingAdvancesCount}</span>
            </div>
          </div>

          {/* Portfolio Table */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Invoice Portfolio & Capital Drawdowns</h3>
              <span className="text-[10px] text-slate-400 font-mono">Interactive Ledger</span>
            </div>

            {invoices.length === 0 ? (
              <div className="py-16 text-center text-slate-500 space-y-2 border border-dashed border-slate-800 rounded-xl">
                <FileText className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="text-xs">No invoices uploaded in current session.</p>
                <p className="text-[10px] text-slate-600">Simulate an invoice upload or select a preset to generate advance capital.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {invoices.map((inv) => (
                  <div key={inv.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3 relative overflow-hidden">
                    
                    {/* Status Top border line indicator */}
                    <div className={`absolute top-0 left-0 right-0 h-1 ${
                      inv.status === 'Settled' ? 'bg-emerald-500' :
                      inv.status === 'Advanced' ? 'bg-amber-500' : 'bg-blue-400'
                    }`} />

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white block">{inv.buyerName}</span>
                          <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                            inv.status === 'Settled' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' :
                            inv.status === 'Advanced' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/10' : 'bg-blue-500/10 text-blue-400 border border-blue-500/10'
                          }`}>
                            {inv.status}
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-400 block font-mono mt-1">{inv.id} • PDF: {inv.fileName}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-slate-400 block">Face Value: <strong className="text-white font-mono">₹{inv.faceValue.toLocaleString()}</strong></span>
                        <span className="text-xs text-teal-400 block">80% Advance offer: <strong className="font-mono">₹{inv.advanceAmount.toLocaleString()}</strong></span>
                      </div>
                    </div>

                    {/* Action draw downs */}
                    {inv.status === "Approved" && (
                      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800">
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-blue-400" /> Funds pre-cleared by underwriter. Ready to draw down.
                        </span>
                        <button
                          onClick={() => onDrawAdvance(inv.id)}
                          disabled={user.availableLimit < inv.advanceAmount}
                          className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-teal-400 to-blue-500 disabled:from-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed hover:from-teal-300 hover:to-blue-400 text-slate-950 font-bold text-[10px] rounded-lg transition-all flex items-center justify-center gap-1"
                        >
                          Draw ₹{inv.advanceAmount.toLocaleString()} Cash <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {inv.status === "Advanced" && (
                      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800">
                        <span className="text-[10px] text-amber-300 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Due in 25 days. Simulate foreign buyer settling face value.
                        </span>
                        <button
                          onClick={() => onRepayInvoice(inv.id)}
                          className="w-full sm:w-auto px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 hover:text-white font-semibold text-[10px] rounded-lg transition-all flex items-center justify-center gap-1"
                        >
                          Simulate Buyer Settlement <RefreshCw className="w-3 h-3 text-teal-400" />
                        </button>
                      </div>
                    )}

                    {inv.status === "Settled" && (
                      <div className="pt-2 text-[10px] text-emerald-300 flex items-center gap-1 border-t border-slate-800 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Remitted fully. Restored limit capacity. Remaining 20% released minus fee.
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
