import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Account } from '@/types';
import { formatCurrency } from '@/utils/formatters';

interface AccountCardProps {
  account: Account;
  onPress?: () => void;
  style?: any;
}

export const AccountCard: React.FC<AccountCardProps> = ({ account, onPress, style }) => {
  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'checking':
        return '#D4002A';
      case 'savings':
        return '#B45309';
      case 'credit':
        return '#7C2D12';
      default:
        return '#666666';
    }
  };

  const getBalanceColor = (type: string, balance: number) => {
    if (type === 'credit') {
      return balance < 0 ? '#DC2626' : '#059669';
    }
    return '#111827';
  };

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'checking':
        return '💳';
      case 'savings':
        return '💰';
      case 'credit':
        return '📋';
      default:
        return '🏦';
    }
  };

  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.accountInfo}>
          <View style={styles.accountNameRow}>
            <Text style={styles.accountIcon}>{getAccountIcon(account.type)}</Text>
            <Text style={styles.accountName}>{account.name}</Text>
          </View>
          <Text style={styles.accountNumber}>{account.accountNumber}</Text>
          {account.routingNumber && (
            <Text style={styles.routingNumber}>Routing: {account.routingNumber}</Text>
          )}
        </View>
        <View style={[styles.typeBadge, { backgroundColor: getAccountTypeColor(account.type) }]}>
          <Text style={styles.typeText}>{account.type.toUpperCase()}</Text>
        </View>
      </View>
      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>
          {account.type === 'credit' ? 'Balance Due' : 'Available Balance'}
        </Text>
        <Text style={[
          styles.balance,
          { color: getBalanceColor(account.type, account.balance) }
        ]}>
          {formatCurrency(account.balance)}
        </Text>
        {account.type === 'credit' && (
          <Text style={styles.creditInfo}>
            📅 Payment due: 15th of next month
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 20,
    marginBottom: 16,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  accountInfo: {
    flex: 1,
  },
  accountNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  accountIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  accountName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  accountNumber: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 2,
  },
  routingNumber: {
    fontSize: 12,
    color: '#999999',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  typeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  balanceContainer: {
    alignItems: 'flex-start',
  },
  balanceLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  balance: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  creditInfo: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
  },
});