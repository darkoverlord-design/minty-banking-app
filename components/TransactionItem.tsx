import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Transaction } from '@/types';
import { formatCurrency, formatDate } from '@/utils/formatters';

interface TransactionItemProps {
  transaction: Transaction;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const isCredit = transaction.type === 'credit';
  const amountColor = isCredit ? '#059669' : '#111827';

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'food & dining':
        return '🍽️';
      case 'transportation':
        return '⛽';
      case 'shopping':
        return '🛍️';
      case 'utilities':
        return '⚡';
      case 'income':
        return '💰';
      case 'transfer':
        return '🔄';
      case 'bank fees':
        return '🏦';
      case 'housing':
        return '🏠';
      case 'insurance':
        return '🛡️';
      case 'entertainment':
        return '🎞️';
      default:
        return '💳';
    }
  };

  const formatTransactionDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return formatDate(dateStr);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={[
          styles.iconContainer,
          { backgroundColor: isCredit ? '#D1FAE5' : '#FEE2E2' }
        ]}>
          <Text style={styles.categoryIcon}>
            {getCategoryIcon(transaction.category)}
          </Text>
        </View>
        <View style={styles.details}>
          <Text style={styles.description} numberOfLines={1}>
            {transaction.description}
          </Text>
          <View style={styles.metaInfo}>
            <Text style={styles.category}>{transaction.category}</Text>
            {transaction.merchant && (
              <Text style={styles.separator}> • </Text>
            )}
            {transaction.merchant && (
              <Text style={styles.merchant} numberOfLines={1}>
                {transaction.merchant}
              </Text>
            )}
          </View>
        </View>
      </View>
      <View style={styles.rightSection}>
        <Text style={[styles.amount, { color: amountColor }]}>
          {isCredit ? '+' : ''}{formatCurrency(transaction.amount)}
        </Text>
        <Text style={styles.date}>{formatTransactionDate(transaction.date)}</Text>
        <Text style={styles.status}>
          {transaction.amount < 0 ? 'Posted' : 'Deposited'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 16,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryIcon: {
    fontSize: 20,
  },
  iconText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  details: {
    flex: 1,
  },
  description: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  category: {
    fontSize: 13,
    color: '#666666',
  },
  separator: {
    fontSize: 13,
    color: '#999999',
  },
  merchant: {
    fontSize: 13,
    color: '#999999',
    flex: 1,
  },
  rightSection: {
    alignItems: 'flex-end',
    minWidth: 80,
  },
  amount: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 2,
  },
  status: {
    fontSize: 11,
    color: '#666666',
    fontWeight: '500',
  },
});