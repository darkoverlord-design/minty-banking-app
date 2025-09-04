import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { accountService, transactionService, realtimeService } from '@/services/database';
import { Account, Transaction } from '@/types';
import { isSupabaseConfigured } from '@/lib/supabase';
import { mockAccounts, mockTransactions } from '@/data/mockData';

export function useDashboardData() {
  const { user, isAuthenticated } = useAuth();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load initial data
  useEffect(() => {
    if (!isAuthenticated || !user) {
      setAccounts([]);
      setTransactions([]);
      setLoading(false);
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!isSupabaseConfigured()) {
          // Use mock data when Supabase is not configured
          console.log('Using mock data - Supabase not configured');
          setAccounts(mockAccounts);
          setTransactions(mockTransactions);
          setLoading(false);
          return;
        }

        // Load real data from Supabase
        const [userAccounts, userTransactions] = await Promise.all([
          accountService.getUserAccounts(user.id),
          transactionService.getAllUserTransactions(user.id, 50),
        ]);

        setAccounts(userAccounts);
        setTransactions(userTransactions);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
        setError('Failed to load data');
        // Fallback to mock data on error
        setAccounts(mockAccounts);
        setTransactions(mockTransactions);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user, isAuthenticated]);

  // Set up real-time subscriptions
  useEffect(() => {
    if (!isAuthenticated || !user || !isSupabaseConfigured()) {
      return;
    }

    const subscriptions: any[] = [];

    // Subscribe to account balance changes
    const accountSubscription = realtimeService.subscribeToAccountBalances(
      user.id,
      (updatedAccount) => {
        setAccounts(prev => 
          prev.map(account => 
            account.id === updatedAccount.id ? updatedAccount : account
          )
        );
      }
    );
    subscriptions.push(accountSubscription);

    // Subscribe to new transactions for each account
    accounts.forEach(account => {
      const transactionSubscription = realtimeService.subscribeToTransactions(
        account.id,
        (newTransaction) => {
          setTransactions(prev => [newTransaction, ...prev].slice(0, 50));
        }
      );
      subscriptions.push(transactionSubscription);
    });

    return () => {
      subscriptions.forEach(subscription => {
        realtimeService.unsubscribe(subscription);
      });
    };
  }, [user, isAuthenticated, accounts.length]);

  const refreshData = async () => {
    if (!isAuthenticated || !user) return;

    try {
      setError(null);

      if (!isSupabaseConfigured()) {
        // Refresh mock data (simulate refresh)
        setAccounts([...mockAccounts]);
        setTransactions([...mockTransactions]);
        return;
      }

      const [userAccounts, userTransactions] = await Promise.all([
        accountService.getUserAccounts(user.id),
        transactionService.getAllUserTransactions(user.id, 50),
      ]);

      setAccounts(userAccounts);
      setTransactions(userTransactions);
    } catch (err) {
      console.error('Error refreshing data:', err);
      setError('Failed to refresh data');
    }
  };

  const totalBalance = accounts
    .filter(account => account.type !== 'credit')
    .reduce((sum, account) => sum + account.balance, 0);

  const recentTransactions = transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return {
    accounts,
    transactions,
    totalBalance,
    recentTransactions,
    loading,
    error,
    refreshData,
    isUsingMockData: !isSupabaseConfigured(),
  };
}