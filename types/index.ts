export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  picture?: string;
  provider?: 'email' | 'google';
}

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit';
  balance: number;
  accountNumber: string;
  routingNumber?: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  amount: number;
  type: 'debit' | 'credit';
  description: string;
  date: string;
  category: string;
  merchant?: string;
}

export interface Payee {
  id: string;
  name: string;
  accountNumber: string;
  category: string;
}

export interface Transfer {
  id: string;
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'failed';
}