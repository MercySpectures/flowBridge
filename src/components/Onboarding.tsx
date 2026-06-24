import React, { useState, useRef } from "react";
import { ArrowRight, ShieldCheck, Upload, Sparkles, Building, FileText, CheckCircle2 } from "lucide-react";

interface OnboardingProps {
  onComplete: (data: {
    businessName: string;
    ownerName: string;
    country: string;
    gstNumber: string;
    aadhaarNumber: string;
  }) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [country, setCountry] = useState("India");
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"empty" | "loading" | "done">("empty");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and drop handlers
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
      simulateFileUpload();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      simulateFileUpload();
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const simulateFileUpload = () => {
    setUploadStatus("loading");
    setTimeout(() => {
      setUploadStatus("done");
    }, 1500);
  };

  const handleNext = () => {
    if (!businessName.trim() || !ownerName.trim()) {
      alert("Please fill in your Business Name and Owner Name.");
      return;
    }
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gstNumber.trim() || !aadhaarNumber.trim()) {
      alert("Please enter your GST and Aadhaar details for underwriting verification.");
      return;
    }
    onComplete({
      businessName,
      ownerName,
      country,
      gstNumber,
      aadhaarNumber,
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 flex items-center justify-center px-4 py-12 relative font-sans" id="onboarding-root">
      
      {/* Decorative Blur */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-xl w-full bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-8 relative z-10">
        
        {/* Brand */}
        <div className="flex justify-center items-center space-x-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
            <span className="text-slate-950 font-black text-xl">F</span>
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white block">FlowBridge</span>
            <span className="text-[9px] block text-teal-400 font-mono tracking-widest uppercase font-bold">Accelerator Portal</span>
          </div>
        </div>

        {/* Multi-step Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 1 ? 'bg-teal-500 text-slate-950' : 'bg-teal-900/40 text-teal-300'}`}>1</div>
            <span className={`text-xs font-semibold ${step === 1 ? 'text-white' : 'text-slate-400'}`}>Business Profile</span>
          </div>
          <div className="w-12 h-px bg-slate-800"></div>
          <div className="flex items-center space-x-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 2 ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-500'}`}>2</div>
            <span className={`text-xs font-semibold ${step === 2 ? 'text-white' : 'text-slate-500'}`}>Digital KYC Link</span>
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-6 animate-fadeIn" id="step-1">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <Building className="w-5 h-5 text-teal-400" /> Let's get onboarded
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Provide basic details about your exporting business. This forms the starting point for your collateral-free underwritten capital line.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2" htmlFor="business-name">Business Name</label>
                <input
                  id="business-name"
                  type="text"
                  placeholder="e.g. IndoGlow Handicrafts Ltd."
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full bg-slate-950/85 border border-slate-800 hover:border-slate-700 focus:border-teal-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white font-sans transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2" htmlFor="owner-name">Owner / Director Full Name</label>
                <input
                  id="owner-name"
                  type="text"
                  placeholder="e.g. Arjun Mehta"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full bg-slate-950/85 border border-slate-800 hover:border-slate-700 focus:border-teal-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white font-sans transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2" htmlFor="business-country">Country</label>
                  <select
                    id="business-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-slate-950/85 border border-slate-800 focus:border-teal-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white font-sans transition-all"
                  >
                    <option value="India">India (RBI Compliant)</option>
                    <option value="Singapore">Singapore</option>
                    <option value="Vietnam">Vietnam</option>
                    <option value="Indonesia">Indonesia</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2" htmlFor="target-currency">Operating Currency</label>
                  <div className="w-full bg-slate-950/40 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-400 font-sans cursor-not-allowed">
                    INR (₹) / USD ($)
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                id="btn-onboarding-step1-next"
                onClick={handleNext}
                disabled={!businessName.trim() || !ownerName.trim()}
                className="w-full py-4 bg-white hover:bg-teal-400 text-slate-950 disabled:bg-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
              >
                Continue to Digital KYC <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 animate-fadeIn" id="step-2">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-400" /> Digital Identity & GST
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connect your business registries securely. Standard 256-bit encrypted API handshake completes instantly.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2" htmlFor="gstin">GSTIN (Indian GST Number)</label>
                <input
                  id="gstin"
                  type="text"
                  placeholder="e.g. 27AAAAA1111A1Z1"
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value.toUpperCase())}
                  maxLength={15}
                  className="w-full bg-slate-950/85 border border-slate-800 hover:border-slate-700 focus:border-teal-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white font-mono transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2" htmlFor="aadhaar">Aadhaar (Director Verification)</label>
                <input
                  id="aadhaar"
                  type="text"
                  placeholder="e.g. 1234-5678-9012"
                  value={aadhaarNumber}
                  onChange={(e) => setAadhaarNumber(e.target.value)}
                  className="w-full bg-slate-950/85 border border-slate-800 hover:border-slate-700 focus:border-teal-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white font-mono transition-all"
                />
              </div>

              {/* Drag and Drop Upload Area */}
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">Upload GST registration or IEC Document</label>
                
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={triggerFileSelect}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${isDragging ? 'border-teal-400 bg-teal-500/5' : 'border-slate-800 hover:border-slate-700 bg-slate-950/50'}`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.png,.jpg,.jpeg"
                  />
                  
                  {uploadStatus === "empty" && (
                    <div className="space-y-2">
                      <Upload className="w-8 h-8 text-slate-500 mx-auto" />
                      <p className="text-xs text-slate-300"><span className="text-teal-400 font-semibold">Click to upload</span> or drag & drop</p>
                      <p className="text-[10px] text-slate-500">PDF, PNG or JPG (Max 5MB)</p>
                    </div>
                  )}

                  {uploadStatus === "loading" && (
                    <div className="space-y-3">
                      <div className="w-6 h-6 border-2 border-teal-400 border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-xs text-slate-400">Verifying signature registry hash...</p>
                    </div>
                  )}

                  {uploadStatus === "done" && (
                    <div className="space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-teal-400 mx-auto" />
                      <p className="text-xs text-slate-200 font-semibold">{file?.name || "gst_declaration_sealed.pdf"}</p>
                      <p className="text-[10px] text-teal-500 font-mono">GST certificate successfully parsed</p>
                    </div>
                  )}

                </div>
              </div>
            </div>

            {/* Quick Note about Sandbox */}
            <div className="bg-teal-500/5 rounded-xl p-3 border border-teal-500/10 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-teal-300">
                <strong>Sandbox Mode:</strong> Verifications automatically pass instantly with standard Gold status and high starting scores.
              </p>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="button"
                id="btn-onboarding-back"
                onClick={() => setStep(1)}
                className="w-1/3 py-4 border border-slate-800 hover:border-slate-700 hover:bg-slate-950 rounded-xl font-bold text-xs uppercase tracking-widest transition-all text-slate-300"
              >
                Back
              </button>
              <button
                type="submit"
                id="btn-onboarding-submit"
                disabled={!gstNumber.trim() || !aadhaarNumber.trim()}
                className="w-2/3 py-4 bg-white hover:bg-teal-400 text-slate-950 disabled:bg-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
              >
                Launch Trade Dashboard <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
