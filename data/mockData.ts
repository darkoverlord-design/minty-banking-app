import { Account, Transaction, Payee, User } from '@/types';

export const mockUser: User = {
  id: '1',
  firstName: 'John',
  lastName: 'Smith',
  email: 'john.smith@email.com',
};

export const mockAccounts: Account[] = [
  {
    id: '1',
    name: 'Everyday Checking',
    type: 'checking',
    balance: 4250.75,
    accountNumber: '****3456',
    routingNumber: '121000248',
  },
  {
    id: '2',
    name: 'Way2Save Savings',
    type: 'savings',
    balance: 12847.32,
    accountNumber: '****7891',
    routingNumber: '121000248',
  },
  {
    id: '3',
    name: 'Platinum Credit Card',
    type: 'credit',
    balance: -1247.83,
    accountNumber: '****5678',
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    accountId: '1',
    amount: -85.42,
    type: 'debit',
    description: 'Grocery Store Purchase',
    date: '2025-01-20',
    category: 'Food & Dining',
    merchant: 'Whole Foods Market',
  },
  {
    id: '2',
    accountId: '1',
    amount: 2500.00,
    type: 'credit',
    description: 'Direct Deposit',
    date: '2025-01-19',
    category: 'Income',
    merchant: 'Tech Corp Inc',
  },
  {
    id: '3',
    accountId: '2',
    amount: 500.00,
    type: 'credit',
    description: 'Transfer from Checking',
    date: '2025-01-18',
    category: 'Transfer',
  },
  {
    id: '4',
    accountId: '1',
    amount: -45.00,
    type: 'debit',
    description: 'Gas Station',
    date: '2025-01-17',
    category: 'Transportation',
    merchant: 'Shell Gas Station',
  },
  {
    id: '5',
    accountId: '3',
    amount: -127.50,
    type: 'debit',
    description: 'Online Purchase',
    date: '2025-01-16',
    category: 'Shopping',
    merchant: 'Amazon',
  },
];

export const mockPayees: Payee[] = [
  {
    id: '1',
    name: 'Electric Company',
    accountNumber: '123456789',
    category: 'Utilities',
  },
  {
    id: '2',
    name: 'Internet Provider',
    accountNumber: '987654321',
    category: 'Utilities',
  },
  {
    id: '3',
    name: 'Credit Card Company',
    accountNumber: '456789123',
    category: 'Credit Cards',
  },
];