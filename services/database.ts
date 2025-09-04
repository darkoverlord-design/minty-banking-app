import { supabase } from '@/lib/supabase';
import { Database } from '@/types/database';
import { User, Account, Transaction, Payee, Transfer } from '@/types';

type Tables = Database['public']['Tables'];

// User operations
export const userService = {
  async getUser(id: string): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching user:', error);
      return null;
    }

    return data ? {
      id: data.id,
      firstName: data.first_name,
      lastName: data.last_name,
      email: data.email,
      picture: data.picture,
      provider: data.provider,
    } : null;
  },

  async createUser(user: Omit<User, 'id'>): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .insert({
        email: user.email,
        first_name: user.firstName,
        last_name: user.lastName,
        picture: user.picture,
        provider: user.provider || 'email',
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating user:', error);
      return null;
    }

    return data ? {
      id: data.id,
      firstName: data.first_name,
      lastName: data.last_name,
      email: data.email,
      picture: data.picture,
      provider: data.provider,
    } : null;
  },

  async updateUser(id: string, updates: Partial<Omit<User, 'id'>>): Promise<User | null> {
    const updateData: any = {};
    if (updates.firstName) updateData.first_name = updates.firstName;
    if (updates.lastName) updateData.last_name = updates.lastName;
    if (updates.email) updateData.email = updates.email;
    if (updates.picture) updateData.picture = updates.picture;
    if (updates.provider) updateData.provider = updates.provider;

    const { data, error } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating user:', error);
      return null;
    }

    return data ? {
      id: data.id,
      firstName: data.first_name,
      lastName: data.last_name,
      email: data.email,
      picture: data.picture,
      provider: data.provider,
    } : null;
  },
};

// Account operations
export const accountService = {
  async getUserAccounts(userId: string): Promise<Account[]> {
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching accounts:', error);
      return [];
    }

    return data.map(account => ({
      id: account.id,
      name: account.name,
      type: account.type,
      balance: account.balance,
      accountNumber: account.account_number,
      routingNumber: account.routing_number,
    }));
  },

  async getAccount(id: string): Promise<Account | null> {
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching account:', error);
      return null;
    }

    return data ? {
      id: data.id,
      name: data.name,
      type: data.type,
      balance: data.balance,
      accountNumber: data.account_number,
      routingNumber: data.routing_number,
    } : null;
  },

  async updateAccountBalance(id: string, balance: number): Promise<boolean> {
    const { error } = await supabase
      .from('accounts')
      .update({ balance })
      .eq('id', id);

    if (error) {
      console.error('Error updating account balance:', error);
      return false;
    }

    return true;
  },
};

// Transaction operations
export const transactionService = {
  async getAccountTransactions(accountId: string, limit: number = 50): Promise<Transaction[]> {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('account_id', accountId)
      .order('date', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching transactions:', error);
      return [];
    }

    return data.map(transaction => ({
      id: transaction.id,
      accountId: transaction.account_id,
      amount: transaction.amount,
      type: transaction.type,
      description: transaction.description,
      date: transaction.date,
      category: transaction.category,
      merchant: transaction.merchant,
    }));
  },

  async getAllUserTransactions(userId: string, limit: number = 50): Promise<Transaction[]> {
    const { data, error } = await supabase
      .from('transactions')
      .select(`
        *,
        accounts!inner (user_id)
      `)
      .eq('accounts.user_id', userId)
      .order('date', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching user transactions:', error);
      return [];
    }

    return data.map(transaction => ({
      id: transaction.id,
      accountId: transaction.account_id,
      amount: transaction.amount,
      type: transaction.type,
      description: transaction.description,
      date: transaction.date,
      category: transaction.category,
      merchant: transaction.merchant,
    }));
  },

  async createTransaction(transaction: Omit<Transaction, 'id'>): Promise<Transaction | null> {
    const { data, error } = await supabase
      .from('transactions')
      .insert({
        account_id: transaction.accountId,
        amount: transaction.amount,
        type: transaction.type,
        description: transaction.description,
        date: transaction.date,
        category: transaction.category,
        merchant: transaction.merchant,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating transaction:', error);
      return null;
    }

    return data ? {
      id: data.id,
      accountId: data.account_id,
      amount: data.amount,
      type: data.type,
      description: data.description,
      date: data.date,
      category: data.category,
      merchant: data.merchant,
    } : null;
  },
};

// Payee operations
export const payeeService = {
  async getUserPayees(userId: string): Promise<Payee[]> {
    const { data, error } = await supabase
      .from('payees')
      .select('*')
      .eq('user_id', userId)
      .order('name', { ascending: true });

    if (error) {
      console.error('Error fetching payees:', error);
      return [];
    }

    return data.map(payee => ({
      id: payee.id,
      name: payee.name,
      accountNumber: payee.account_number,
      category: payee.category,
    }));
  },

  async createPayee(userId: string, payee: Omit<Payee, 'id'>): Promise<Payee | null> {
    const { data, error } = await supabase
      .from('payees')
      .insert({
        user_id: userId,
        name: payee.name,
        account_number: payee.accountNumber,
        category: payee.category,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating payee:', error);
      return null;
    }

    return data ? {
      id: data.id,
      name: data.name,
      accountNumber: data.account_number,
      category: data.category,
    } : null;
  },

  async deletePayee(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('payees')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting payee:', error);
      return false;
    }

    return true;
  },
};

// Transfer operations
export const transferService = {
  async getUserTransfers(userId: string): Promise<Transfer[]> {
    const { data, error } = await supabase
      .from('transfers')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) {
      console.error('Error fetching transfers:', error);
      return [];
    }

    return data.map(transfer => ({
      id: transfer.id,
      fromAccountId: transfer.from_account_id,
      toAccountId: transfer.to_account_id,
      amount: transfer.amount,
      description: transfer.description,
      date: transfer.date,
      status: transfer.status,
    }));
  },

  async createTransfer(userId: string, transfer: Omit<Transfer, 'id' | 'status'>): Promise<Transfer | null> {
    const { data, error } = await supabase
      .from('transfers')
      .insert({
        user_id: userId,
        from_account_id: transfer.fromAccountId,
        to_account_id: transfer.toAccountId,
        amount: transfer.amount,
        description: transfer.description,
        date: transfer.date,
        status: 'pending',
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating transfer:', error);
      return null;
    }

    return data ? {
      id: data.id,
      fromAccountId: data.from_account_id,
      toAccountId: data.to_account_id,
      amount: data.amount,
      description: data.description,
      date: data.date,
      status: data.status,
    } : null;
  },

  async updateTransferStatus(id: string, status: Transfer['status']): Promise<boolean> {
    const { error } = await supabase
      .from('transfers')
      .update({ status })
      .eq('id', id);

    if (error) {
      console.error('Error updating transfer status:', error);
      return false;
    }

    return true;
  },
};

// Real-time subscriptions
export const realtimeService = {
  subscribeToTransactions(accountId: string, callback: (transaction: Transaction) => void) {
    return supabase
      .channel(`transactions:${accountId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'transactions',
          filter: `account_id=eq.${accountId}`,
        },
        (payload) => {
          const data = payload.new as Tables['transactions']['Row'];
          callback({
            id: data.id,
            accountId: data.account_id,
            amount: data.amount,
            type: data.type,
            description: data.description,
            date: data.date,
            category: data.category,
            merchant: data.merchant,
          });
        }
      )
      .subscribe();
  },

  subscribeToAccountBalances(userId: string, callback: (account: Account) => void) {
    return supabase
      .channel(`accounts:${userId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'accounts',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          const data = payload.new as Tables['accounts']['Row'];
          callback({
            id: data.id,
            name: data.name,
            type: data.type,
            balance: data.balance,
            accountNumber: data.account_number,
            routingNumber: data.routing_number,
          });
        }
      )
      .subscribe();
  },

  unsubscribe(channel: any) {
    return supabase.removeChannel(channel);
  },
};