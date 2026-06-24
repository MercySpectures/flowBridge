import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini API Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

interface AppState {
  user: {
    id: string;
    businessName: string;
    ownerName: string;
    country: string;
    gstNumber: string;
    aadhaarNumber: string;
    flowScore: number;
    tier: 'Platinum' | 'Gold' | 'Silver' | 'Building';
    kycStatus: 'Uninitiated' | 'Pending' | 'Verified' | 'Failed';
    availableLimit: number;
    maxLimit: number;
    totalAdvances: number;
    balance: number;
  };
  transactions: Array<{
    id: string;
    amount: number;
    currency: 'USD' | 'INR' | 'EUR' | 'GBP';
    inrEquivalent: number;
    fxRate: number;
    status: 'Initiated' | 'Processing' | 'Settled';
    timestamp: string;
    sender: string;
    receiver: string;
    routingType: string;
  }>;
  invoices: Array<{
    id: string;
    fileName: string;
    buyerName: string;
    faceValue: number;
    advanceAmount: number;
    status: 'Pending' | 'Approved' | 'Advanced' | 'Settled' | 'Rejected';
    dueDate: string;
    uploadedAt: string;
  }>;
}

// Global In-Memory Store
let state: AppState = {
  user: {
    id: "user_101",
    businessName: "IndoGlow Exports",
    ownerName: "Arjun Mehta",
    country: "India",
    gstNumber: "27AAAAA1111A1Z1",
    aadhaarNumber: "1234-5678-9012",
    flowScore: 720,
    tier: "Gold",
    kycStatus: "Verified",
    availableLimit: 480000,
    maxLimit: 600000,
    totalAdvances: 120000,
    balance: 85200,
  },
  transactions: [
    {
      id: "TX-9021",
      amount: 4500,
      currency: "USD",
      inrEquivalent: 378900,
      fxRate: 84.20,
      status: "Settled",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      sender: "Nouveau Boutique LLC (US)",
      receiver: "IndoGlow Exports",
      routingType: "Wise Smart-Route"
    },
    {
      id: "TX-9022",
      amount: 8200,
      currency: "USD",
      inrEquivalent: 690440,
      fxRate: 84.20,
      status: "Settled",
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
      sender: "Aura Living Inc (Canada)",
      receiver: "IndoGlow Exports",
      routingType: "Wise Smart-Route"
    },
    {
      id: "TX-9023",
      amount: 3200,
      currency: "USD",
      inrEquivalent: 269440,
      fxRate: 84.20,
      status: "Processing",
      timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(), // 2 mins ago
      sender: "Vogue Retailers (UK)",
      receiver: "IndoGlow Exports",
      routingType: "Wise Smart-Route"
    }
  ],
  invoices: [
    {
      id: "INV-2026-001",
      fileName: "Nouveau_Boutique_USD_4500.pdf",
      buyerName: "Nouveau Boutique LLC",
      faceValue: 378900,
      advanceAmount: 303120, // 80%
      status: "Settled",
      dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      uploadedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "INV-2026-002",
      fileName: "Aura_Living_USD_8200.pdf",
      buyerName: "Aura Living Inc",
      faceValue: 690440,
      advanceAmount: 552352, // 80%
      status: "Advanced",
      dueDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
      uploadedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    }
  ]
};

// Helper to recalculate FlowScore and Credit Limits
function updateFlowEngine() {
  const baseScore = 450;
  
  // 1. Transaction Volume contribution (Max 250 points)
  // Let's look at total settled transactions
  const settledTotal = state.transactions
    .filter(t => t.status === "Settled")
    .reduce((sum, t) => sum + t.inrEquivalent, 0);
  const volumeScore = Math.min(250, Math.floor((settledTotal / 1500000) * 250));

  // 2. Frequency contribution (Max 200 points)
  const settledCount = state.transactions.filter(t => t.status === "Settled").length;
  const frequencyScore = Math.min(200, settledCount * 50);

  // 3. Repeat Buyer / Health Factor (Max 150 points)
  // More transactions, higher health factor
  const uniqueBuyers = new Set(state.transactions.map(t => t.sender)).size;
  const repeatBuyerScore = Math.min(150, uniqueBuyers * 40);

  // 4. KYC Status contribution (Verified = 100 points)
  const kycScore = state.user.kycStatus === "Verified" ? 100 : state.user.kycStatus === "Pending" ? 30 : 0;

  // Total Score (Capped between 300 and 1000)
  const score = Math.min(1000, Math.max(300, baseScore + volumeScore + frequencyScore + repeatBuyerScore + kycScore));
  
  state.user.flowScore = score;

  // Determine credit limit based on FlowScore
  // e.g., 1 FlowScore point = 1,000 INR of maximum limit
  const baseMultiplier = 1000;
  state.user.maxLimit = score * baseMultiplier;

  // Calculate active advanced invoice totals
  const activeAdvances = state.invoices
    .filter(inv => inv.status === "Advanced")
    .reduce((sum, inv) => sum + inv.advanceAmount, 0);

  state.user.totalAdvances = activeAdvances;
  state.user.availableLimit = Math.max(0, state.user.maxLimit - activeAdvances);

  // Set Tier
  if (score >= 850) {
    state.user.tier = "Platinum";
  } else if (score >= 700) {
    state.user.tier = "Gold";
  } else if (score >= 550) {
    state.user.tier = "Silver";
  } else {
    state.user.tier = "Building";
  }
}

// Run engine initially
updateFlowEngine();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API ROUTES ---

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Get current state
  app.get("/api/session", (req, res) => {
    updateFlowEngine();
    res.json(state);
  });

  // Reset or initialize new onboarding
  app.post("/api/auth/reset", (req, res) => {
    state = {
      user: {
        id: "user_new",
        businessName: "",
        ownerName: "",
        country: "India",
        gstNumber: "",
        aadhaarNumber: "",
        flowScore: 450,
        tier: "Building",
        kycStatus: "Uninitiated",
        availableLimit: 450000,
        maxLimit: 450000,
        totalAdvances: 0,
        balance: 0,
      },
      transactions: [],
      invoices: []
    };
    updateFlowEngine();
    res.json(state);
  });

  // Digital KYC Submit
  app.post("/api/onboard", (req, res) => {
    const { businessName, ownerName, country, gstNumber, aadhaarNumber } = req.body;
    
    state.user.businessName = businessName || "Global Trade MSME";
    state.user.ownerName = ownerName || "Trade Owner";
    state.user.country = country || "India";
    state.user.gstNumber = gstNumber || "27GSTXXXXXX1Z2";
    state.user.aadhaarNumber = aadhaarNumber || "0000-0000-0000";
    state.user.kycStatus = "Verified"; // Instantly verify for rich mock flow
    state.user.balance = state.user.balance || 25000; // Gift starting balance
    
    updateFlowEngine();
    res.json(state);
  });

  // Initiate custom smart-routed payment
  app.post("/api/payment/create", (req, res) => {
    const { amount, currency, sender, receiver } = req.body;
    const fxRate = 84.20; // 1 USD = 84.20 INR
    const inrEquivalent = Math.round(amount * (currency === 'INR' ? 1 : fxRate));

    const newTx = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      amount: Number(amount),
      currency: currency || "USD",
      inrEquivalent,
      fxRate,
      status: "Initiated" as const,
      timestamp: new Date().toISOString(),
      sender: sender || "Overseas Buyer LLC",
      receiver: receiver || state.user.businessName,
      routingType: "Wise Smart-Route"
    };

    state.transactions.unshift(newTx);
    updateFlowEngine();

    // Background status update simulator: Initiated -> Processing -> Settled
    setTimeout(() => {
      const tx = state.transactions.find(t => t.id === newTx.id);
      if (tx) {
        tx.status = "Processing";
        updateFlowEngine();
      }
    }, 4000);

    setTimeout(() => {
      const tx = state.transactions.find(t => t.id === newTx.id);
      if (tx) {
        tx.status = "Settled";
        // When settled, deposit funds to user's virtual balance!
        if (tx.receiver === state.user.businessName) {
          state.user.balance += tx.inrEquivalent;
        }
        updateFlowEngine();
      }
    }, 10000);

    res.json({ message: "Payment initiated", transaction: newTx, state });
  });

  // Mock Invoice Upload
  app.post("/api/invoice/upload", (req, res) => {
    const { fileName, buyerName, faceValue } = req.body;
    const value = Number(faceValue) || 100000;
    const advanceOffer = Math.round(value * 0.80);

    const newInvoice = {
      id: `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      fileName: fileName || "invoice_export_smart.pdf",
      buyerName: buyerName || "Global Logistics Corp",
      faceValue: value,
      advanceAmount: advanceOffer,
      status: "Approved" as const, // Ready for direct advance
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      uploadedAt: new Date().toISOString(),
    };

    state.invoices.unshift(newInvoice);
    updateFlowEngine();
    res.json({ invoice: newInvoice, state });
  });

  // Invoice Advance Request (Capital draw-down)
  app.post("/api/invoice/advance", (req, res) => {
    const { invoiceId } = req.body;
    const invoice = state.invoices.find(inv => inv.id === invoiceId);

    if (!invoice) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    if (invoice.status !== "Approved") {
      return res.status(400).json({ error: "Invoice is not in approved state for advances" });
    }

    if (state.user.availableLimit < invoice.advanceAmount) {
      return res.status(400).json({ error: "Insufficient available credit limit. Improve your FlowScore to unlock more credit." });
    }

    // Process Advance
    invoice.status = "Advanced";
    state.user.balance += invoice.advanceAmount; // Instantly credit the advance to cash balance!
    updateFlowEngine();

    res.json({ success: true, invoice, state });
  });

  // Settled an invoice (simulate payment from the buyer)
  app.post("/api/invoice/repay", (req, res) => {
    const { invoiceId } = req.body;
    const invoice = state.invoices.find(inv => inv.id === invoiceId);

    if (!invoice || invoice.status !== "Advanced") {
      return res.status(400).json({ error: "Invoice cannot be settled in current state" });
    }

    invoice.status = "Settled";
    // Deduct face value minus advance from balance (user receives the remaining 20% buffer minus minor fee)
    const reserveRemittance = Math.round(invoice.faceValue * 0.18); // 20% minus 2% fee
    state.user.balance += reserveRemittance;
    updateFlowEngine();

    res.json({ success: true, invoice, state });
  });

  // AI Mentor Chat Integration with secure Gemini SDK call
  app.post("/api/ai/mentor", async (req, res) => {
    const { prompt, history } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    try {
      // Formulate detailed telemetry context for the AI
      const settledCount = state.transactions.filter(t => t.status === "Settled").length;
      const invoiceCount = state.invoices.length;
      const advancedTotal = state.invoices
        .filter(i => i.status === "Advanced")
        .reduce((sum, i) => sum + i.advanceAmount, 0);

      const telemetryContext = `
[CURRENT SYSTEM DATA FOR ${state.user.businessName || "UNONBOARDED MSME"}]
- Owner: ${state.user.ownerName || "Unregistered"}
- Country: ${state.user.country}
- FlowScore™: ${state.user.flowScore}/1000 (Tier: ${state.user.tier})
- Max Credit Limit: ₹${state.user.maxLimit.toLocaleString()}
- Available Credit Limit: ₹${state.user.availableLimit.toLocaleString()}
- Total active advances drawn: ₹${state.user.totalAdvances.toLocaleString()}
- Virtual cash account balance: ₹${state.user.balance.toLocaleString()}
- Total settled cross-border transactions: ${settledCount} (Last transactions: ${JSON.stringify(state.transactions.slice(0, 3))})
- Total active invoices: ${invoiceCount} (Detailed: ${JSON.stringify(state.invoices.slice(0, 2))})
      `;

      const systemInstruction = `
You are the FlowBridge AI Mentor, an elite, professional Global Treasury Advisory Agent & Trade Finance specialist for MSMEs.
Your role is to guide MSMEs in emerging markets (particularly India) on how to navigate global trade, bridge their credit gap, optimize cash flows, handle Reserve Bank of India (RBI) FEMA guidelines, leverage export incentives, and scale their businesses safely.

Key instructions:
1. Speak as a premium, highly knowledgeable, supportive financial expert. Keep your advice practical, actionable, and structured (use bold headers, lists, and numbers).
2. Directly reference the user's FlowBridge telemetry when answering. Praise them if their FlowScore is high (>700), or advise them on specific concrete ways to raise it if it is lower (e.g. increase payment frequency, settle invoices on time, finish KYC verification).
3. Introduce FEMA rules when appropriate (e.g., in India, inward remittances must be declared with an FIRC - Foreign Inward Remittance Certificate - within 21 days, and exports must be realized within 9 months).
4. Act as an active coach. Highlight the "FlowBridge Growth Loop": "More Settled Payments -> Higher FlowScore -> Expanded Capital Credit -> Accelerated Business Expansion".
5. Never output system code, developer variables, or mock simulation technicalities. Treat this as completely real.
      `;

      // Build system prompt and contents
      const fullPrompt = `
${telemetryContext}

User Query: ${prompt}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: fullPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const text = response.text || "I apologize, but I could not formulate a response at this moment. Let's discuss your cash flow health.";
      res.json({ text });

    } catch (err: any) {
      console.error("Gemini API Error in AI Mentor:", err);
      res.status(500).json({ 
        error: "Our treasury AI engine is processing other transactions. Please try again shortly.", 
        details: err.message 
      });
    }
  });


  // --- VITE MIDDLEWARE SETUP ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
