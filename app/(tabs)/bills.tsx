import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { mockAccounts, mockPayees } from '@/data/mockData';
import { CustomButton } from '@/components/CustomButton';
import { formatCurrency } from '@/utils/formatters';
import { Plus, Calendar } from 'lucide-react-native';

export default function BillsScreen() {
  const [selectedAccount, setSelectedAccount] = useState(mockAccounts[0].id);
  const [selectedPayee, setSelectedPayee] = useState(mockPayees[0].id);
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAddPayee, setShowAddPayee] = useState(false);

  const handlePayBill = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    const paymentAmount = parseFloat(amount);
    const sourceAccount = mockAccounts.find(acc => acc.id === selectedAccount);
    
    if (sourceAccount && sourceAccount.balance < paymentAmount) {
      Alert.alert('Error', 'Insufficient funds');
      return;
    }

    setLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const payee = mockPayees.find(p => p.id === selectedPayee);
      Alert.alert(
        'Payment Scheduled',
        `Payment of ${formatCurrency(paymentAmount)} to ${payee?.name} has been scheduled.`,
        [
          {
            text: 'OK',
            onPress: () => {
              setAmount('');
              setMemo('');
            },
          },
        ]
      );
      setLoading(false);
    }, 2000);
  };

  const getAccountDisplayName = (accountId: string) => {
    const account = mockAccounts.find(acc => acc.id === accountId);
    return account ? `${account.name} (${account.accountNumber})` : '';
  };

  const selectedAccountBalance = mockAccounts.find(acc => acc.id === selectedAccount)?.balance || 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Pay Bills</Text>
          <Text style={styles.subtitle}>Pay bills and manage automatic payments</Text>
        </View>

        {/* Autopay Status */}
        <View style={styles.autopayBanner}>
          <Text style={styles.autopayText}>✅ 3 bills are set up for AutoPay</Text>
          <TouchableOpacity>
            <Text style={styles.manageBillsText}>Manage</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Bill Pay */}
        <View style={styles.quickPayContainer}>
          <Text style={styles.sectionTitle}>Payees</Text>
          <View style={styles.quickPayGrid}>
            {mockPayees.map((payee) => {
              const getPayeeIcon = (category: string) => {
                switch (category.toLowerCase()) {
                  case 'utilities': return '⚡';
                  case 'credit cards': return '📋';
                  case 'insurance': return '🛡️';
                  case 'phone': return '📱';
                  case 'entertainment': return '🎞️';
                  default: return '🏦';
                }
              };
              
              return (
                <TouchableOpacity
                  key={payee.id}
                  style={[
                    styles.quickPayItem,
                    selectedPayee === payee.id && styles.selectedPayee
                  ]}
                  onPress={() => setSelectedPayee(payee.id)}
                >
                  <Text style={styles.payeeIcon}>{getPayeeIcon(payee.category)}</Text>
                  <Text style={styles.quickPayName} numberOfLines={2}>{payee.name}</Text>
                  <Text style={styles.quickPayCategory}>{payee.category}</Text>
                  <Text style={styles.payeeStatus}>AutoPay: On</Text>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity
              style={[styles.quickPayItem, styles.addPayeeItem]}
              onPress={() => setShowAddPayee(true)}
            >
              <Plus color="#D4002A" size={24} />
              <Text style={styles.addPayeeText}>Add New Payee</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.form}>
          {/* Payment Account */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Pay From Account</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedAccount}
                onValueChange={(itemValue) => setSelectedAccount(itemValue)}
                style={styles.picker}
              >
                {mockAccounts
                  .filter(account => account.type !== 'credit')
                  .map((account) => (
                  <Picker.Item
                    key={account.id}
                    label={getAccountDisplayName(account.id)}
                    value={account.id}
                  />
                ))}
              </Picker>
            </View>
            <Text style={styles.balanceText}>
              Available: {formatCurrency(selectedAccountBalance)}
            </Text>
          </View>

          {/* Payee Selection */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Pay To</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedPayee}
                onValueChange={(itemValue) => setSelectedPayee(itemValue)}
                style={styles.picker}
              >
                {mockPayees.map((payee) => (
                  <Picker.Item
                    key={payee.id}
                    label={`${payee.name} - ${payee.category}`}
                    value={payee.id}
                  />
                ))}
              </Picker>
            </View>
          </View>

          {/* Amount */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Payment Amount</Text>
            <View style={styles.amountInputContainer}>
              <Text style={styles.dollarSign}>$</Text>
              <TextInput
                style={styles.amountInput}
                value={amount}
                onChangeText={setAmount}
                placeholder="0.00"
                keyboardType="numeric"
                autoComplete="off"
              />
            </View>
            <View style={styles.suggestedAmounts}>
              <TouchableOpacity style={styles.suggestedAmount}>
                <Text style={styles.suggestedAmountText}>Last Payment: $156.23</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Payment Options */}
          <View style={styles.paymentOptions}>
            <Text style={styles.label}>Payment Options</Text>
            <TouchableOpacity style={styles.optionRow}>
              <Text style={styles.optionText}>📅 Pay today</Text>
              <Text style={styles.optionStatus}>✓</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionRow}>
              <Text style={styles.optionText}>🔄 Set up AutoPay</Text>
              <Text style={styles.optionArrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionRow}>
              <Text style={styles.optionText}>📆 Schedule for later</Text>
              <Text style={styles.optionArrow}>›</Text>
            </TouchableOpacity>
          </View>

          {/* Memo */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Memo (Optional)</Text>
            <TextInput
              style={styles.input}
              value={memo}
              onChangeText={setMemo}
              placeholder="Add a note for this payment"
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Schedule Payment */}
          <View style={styles.scheduleContainer}>
            <Calendar color="#D4002A" size={20} />
            <Text style={styles.scheduleText}>Payment will be processed today</Text>
          </View>

          {/* Pay Button */}
          <CustomButton
            title={loading ? 'Processing Payment...' : 'Pay Now'}
            onPress={handlePayBill}
            disabled={loading}
            style={styles.payButton}
          />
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
    color: '#666666',
  },
  autopayBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E7F5E7',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
  },
  autopayText: {
    fontSize: 14,
    color: '#166534',
    fontWeight: '500',
  },
  manageBillsText: {
    fontSize: 14,
    color: '#D4002A',
    fontWeight: '600',
  },
  quickPayContainer: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  quickPayGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickPayItem: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    width: '48%',
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minHeight: 120,
  },
  selectedPayee: {
    borderColor: '#D4002A',
    backgroundColor: '#FEF2F2',
  },
  payeeIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  addPayeeItem: {
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
    borderStyle: 'dashed',
  },
  quickPayName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
    marginBottom: 4,
  },
  quickPayCategory: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
  },
  payeeStatus: {
    fontSize: 11,
    color: '#059669',
    fontWeight: '500',
  },
  addPayeeText: {
    fontSize: 14,
    color: '#D4002A',
    marginTop: 4,
    fontWeight: '500',
  },
  form: {
    padding: 24,
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dollarSign: {
    fontSize: 24,
    fontWeight: '600',
    color: '#666666',
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'left',
  },
  suggestedAmounts: {
    marginTop: 8,
  },
  suggestedAmount: {
    backgroundColor: '#F9FAFB',
    padding: 8,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  suggestedAmountText: {
    fontSize: 12,
    color: '#666666',
  },
  paymentOptions: {
    marginBottom: 24,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  optionText: {
    fontSize: 16,
    color: '#111827',
  },
  optionStatus: {
    fontSize: 18,
    color: '#D4002A',
    fontWeight: 'bold',
  },
  optionArrow: {
    fontSize: 18,
    color: '#666666',
  },
  balanceText: {
    fontSize: 14,
    color: '#059669',
    marginTop: 8,
    fontWeight: '500',
  },
  scheduleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
  },
  scheduleText: {
    fontSize: 14,
    color: '#D4002A',
    marginLeft: 8,
    fontWeight: '500',
  },
  payButton: {
    marginTop: 8,
  },
});