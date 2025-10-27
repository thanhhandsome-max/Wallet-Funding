export interface User {
  id: string;
  name: string;
  avatar: string;
  phone?: string;
  email?: string;
  accountNumber?: string;
  balance?: number;
}

export interface QuickAction {
  id: string;
  title: string;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'payment' | 'loan' | 'investment' | 'insurance' | 'savings';
  title: string;
  description: string;
  amount: number;
  date: string;
  status: 'success' | 'pending' | 'failed';
  icon: string;
  color: string;
  recipient?: string;
  reference?: string;
}

export interface BankCard {
  id: string;
  type: 'debit' | 'credit';
  number: string;
  holder: string;
  expiry: string;
  balance: number;
  limit?: number;
  status: 'active' | 'blocked' | 'expired';
}

export interface SavingsAccount {
  id: string;
  name: string;
  balance: number;
  interestRate: number;
  term: number; // months
  startDate: string;
  maturityDate: string;
  status: 'active' | 'matured' | 'closed';
}

export interface LoanAccount {
  id: string;
  type: string;
  amount: number;
  remainingAmount: number;
  interestRate: number;
  term: number; // months
  monthlyPayment: number;
  startDate: string;
  nextPaymentDate: string;
  status: 'active' | 'paid' | 'overdue';
}

export interface Insurance {
  id: string;
  type: string;
  name: string;
  premium: number;
  coverage: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'cancelled';
}

export interface Investment {
  id: string;
  type: string;
  name: string;
  amount: number;
  currentValue: number;
  profit: number;
  profitPercent: number;
  purchaseDate: string;
  status: 'active' | 'sold';
}