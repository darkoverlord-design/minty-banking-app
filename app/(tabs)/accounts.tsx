import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { AccountCard } from '@/components/AccountCard';
import { TransactionItem } from '@/components/TransactionItem';
import { mockAccounts, mockTransactions } from '@/data/mockData';
import { formatCurrency } from '@/utils/formatters';
import { Download, FileText, Phone } from 'lucide-react-native';

export default function AccountsScreen() {
  const [selectedAccountId, setSelectedAccountId] = React.useState(mockAccounts[0].id);

  const selectedAccount = mockAccounts.find(acc => acc.id === selectedAccountId);
  const accountTransactions = mockTransactions
    .filter(transaction => transaction.accountId === selectedAccountId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Account Details</Text>
          <Text style={styles.subtitle}>View and manage your accounts</Text>
        </View>

        {/* Account Selection */}
        <View style={styles.accountSelection}>
          <Text style={styles.sectionTitle}>Select Account</Text>
          {mockAccounts.map((account) => (
            <TouchableOpacity
              key={account.id}
              onPress={() => setSelectedAccountId(account.id)}
            >
              <AccountCard
                account={account}
                style={[
                  selectedAccountId === account.id && styles.selectedAccount
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Account Details */}
        {selectedAccount && (
          <View style={styles.detailsContainer}>
            <Text style={styles.sectionTitle}>Account Information</Text>
            <View style={styles.detailsCard}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Account Name</Text>
                <Text style={styles.detailValue}>{selectedAccount.name}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Account Number</Text>
                <Text style={styles.detailValue}>{selectedAccount.accountNumber}</Text>
              </View>
              {selectedAccount.routingNumber && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Routing Number</Text>
                  <Text style={styles.detailValue}>{selectedAccount.routingNumber}</Text>
                </View>
              )}
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Account Type</Text>
                <Text style={styles.detailValue}>
                  {selectedAccount.type.charAt(0).toUpperCase() + selectedAccount.type.slice(1)}
                </Text>
              </View>
            </View>

            {/* Account Actions */}
            <View style={styles.actionsContainer}>
              <TouchableOpacity style={styles.actionButton}>
                <Download color="#1E40AF" size={20} />
                <Text style={styles.actionText}>Download Statement</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <FileText color="#1E40AF" size={20} />
                <Text style={styles.actionText}>View Details</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Phone color="#1E40AF" size={20} />
                <Text style={styles.actionText}>Contact Support</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Account Transactions */}
        <View style={styles.transactionsContainer}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <View style={styles.transactionsList}>
            {accountTransactions.length > 0 ? (
              accountTransactions.map((transaction) => (
                <TransactionItem
                  key={transaction.id}
                  transaction={transaction}
                />
              ))
            ) : (
              <View style={styles.noTransactions}>
                <Text style={styles.noTransactionsText}>
                  No transactions found for this account
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  accountSelection: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  selectedAccount: {
    borderWidth: 2,
    borderColor: '#1E40AF',
  },
  detailsContainer: {
    padding: 24,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  detailLabel: {
    fontSize: 16,
    color: '#6B7280',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  actionButton: {
    alignItems: 'center',
    padding: 16,
  },
  actionText: {
    fontSize: 12,
    color: '#1E40AF',
    marginTop: 8,
    fontWeight: '500',
  },
  transactionsContainer: {
    backgroundColor: '#FFFFFF',
    paddingTop: 24,
  },
  transactionsList: {
    marginTop: 8,
  },
  noTransactions: {
    padding: 40,
    alignItems: 'center',
  },
  noTransactionsText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
});