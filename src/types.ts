export interface User {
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
}

export interface Transaction {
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
}

export interface Invoice {
  id: string;
  fileName: string;
  buyerName: string;
  faceValue: number;
  advanceAmount: number;
  status: 'Pending' | 'Approved' | 'Advanced' | 'Settled' | 'Rejected';
  dueDate: string;
  uploadedAt: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
