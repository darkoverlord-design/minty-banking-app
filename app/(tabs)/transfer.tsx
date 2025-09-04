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
  Switch,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { mockAccounts } from '@/data/mockData';
import { CustomButton } from '@/components/CustomButton';
import { formatCurrency } from '@/utils/formatters';
import { ArrowDown, Shield, Clock, DollarSign, Globe, Zap, AlertTriangle, CheckCircle } from 'lucide-react-native';

export default function TransferScreen() {
  const [fromAccount, setFromAccount] = useState(mockAccounts[0].id);
  const [toAccount, setToAccount] = useState(mockAccounts[1].id);
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [loading, setLoading] = useState(false);
  const [transferType, setTransferType] = useState('ach'); // ach, wire, zelle
  const [priority, setPriority] = useState('standard'); // standard, express, instant
  const [fraudCheckEnabled, setFraudCheckEnabled] = useState(true);
  const [externalRecipient, setExternalRecipient] = useState('');
  const [routingNumber, setRoutingNumber] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [isExternalTransfer, setIsExternalTransfer] = useState(false);

  const getTransferDetails = () => {
    switch (transferType) {
      case 'ach':
        return {
          method: priority === 'express' ? 'ACH Same Day' : 'ACH Standard',
          time: priority === 'express' ? 'Same business day' : '1-3 business days',
          fee: priority === 'express' ? '$3.00' : '$0.00',
          limit: '$5,000.00',
          icon: <DollarSign color="#D4002A" size={20} />
        };
      case 'wire':
        return {
          method: isExternalTransfer ? 'International Wire' : 'Domestic Wire',
          time: isExternalTransfer ? '1-5 business days' : 'Same business day',
          fee: isExternalTransfer ? '$45.00' : '$25.00',
          limit: '$100,000.00',
          icon: <Globe color="#D4002A" size={20} />
        };
      case 'zelle':
        return {
          method: 'Zelle® Instant Transfer',
          time: 'Usually within minutes',
          fee: '$0.00',
          limit: '$2,500.00',
          icon: <Zap color="#D4002A" size={20} />
        };
      default:
        return {
          method: 'ACH Standard',
          time: '1-3 business days',
          fee: '$0.00',
          limit: '$5,000.00',
          icon: <DollarSign color="#D4002A" size={20} />
        };
    }
  };

  const validateTransfer = () => {
    const transferAmount = parseFloat(amount);
    const details = getTransferDetails();
    const maxLimit = parseFloat(details.limit.replace(/[$,]/g, ''));
    
    if (transferAmount > maxLimit) {
      Alert.alert('Transfer Limit Exceeded', `Maximum ${transferType.toUpperCase()} limit is ${details.limit}`);
      return false;
    }
    
    if (transferType === 'wire' && transferAmount < 100) {
      Alert.alert('Wire Transfer Minimum', 'Wire transfers require a minimum of $100.00');
      return false;
    }
    
    return true;
  };

  const simulateFraudCheck = async () => {
    if (!fraudCheckEnabled) return true;
    
    // Simulate fraud detection
    return new Promise((resolve) => {
      setTimeout(() => {
        const fraudRisk = Math.random() < 0.1; // 10% chance of fraud alert
        if (fraudRisk) {
          Alert.alert(
            'Security Alert',
            'This transaction requires additional verification. Please contact customer service.',
            [{ text: 'OK', onPress: () => resolve(false) }]
          );
        } else {
          resolve(true);
        }
      }, 1500);
    });
  };
  const handleTransfer = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (!isExternalTransfer && fromAccount === toAccount) {
      Alert.alert('Error', 'Cannot transfer to the same account');
      return;
    }

    if (isExternalTransfer && (!externalRecipient || !routingNumber || !recipientName)) {
      Alert.alert('Error', 'Please fill in all external transfer details');
      return;
    }

    if (!validateTransfer()) {
      return;
    }

    const transferAmount = parseFloat(amount);
    const sourceAccount = mockAccounts.find(acc => acc.id === fromAccount);
    
    if (sourceAccount && sourceAccount.balance < transferAmount) {
      Alert.alert('Error', 'Insufficient funds');
      return;
    }

    setLoading(true);
    
    try {
      // Fraud check
      const fraudCheckPassed = await simulateFraudCheck();
      if (!fraudCheckPassed) {
        setLoading(false);
        return;
      }
      
      // Simulate API processing
      const details = getTransferDetails();
      setTimeout(() => {
        Alert.alert(
          'Transfer Initiated',
          `${formatCurrency(transferAmount)} ${details.method} transfer has been initiated.\n\nEstimated completion: ${details.time}\nTracking ID: WF${Date.now()}`,
          [
            {
              text: 'OK',
              onPress: () => {
                setAmount('');
                setMemo('');
                setExternalRecipient('');
                setRoutingNumber('');
                setRecipientName('');
              },
            },
          ]
        );
        setLoading(false);
      }, 3000);
    } catch (error) {
      Alert.alert('Transfer Failed', 'Please try again or contact customer service.');
      setLoading(false);
    }
  };

  const getAccountDisplayName = (accountId: string) => {
    const account = mockAccounts.find(acc => acc.id === accountId);
    return account ? `${account.name} (${account.accountNumber})` : '';
  };

  const availableBalance = mockAccounts.find(acc => acc.id === fromAccount)?.balance || 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Transfer & Pay</Text>
          <Text style={styles.subtitle}>Move money between accounts or send to others</Text>
        </View>

        {/* Enhanced Transfer Types */}
        <View style={styles.transferTypes}>
          <TouchableOpacity 
            style={[styles.transferType, transferType === 'ach' && styles.selectedType]}
            onPress={() => setTransferType('ach')}
          >
            <DollarSign color={transferType === 'ach' ? '#FFFFFF' : '#666666'} size={16} />
            <Text style={[styles.transferTypeText, transferType !== 'ach' && styles.inactiveText]}>ACH Transfer</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.transferType, transferType === 'wire' && styles.selectedType]}
            onPress={() => setTransferType('wire')}
          >
            <Globe color={transferType === 'wire' ? '#FFFFFF' : '#666666'} size={16} />
            <Text style={[styles.transferTypeText, transferType !== 'wire' && styles.inactiveText]}>Wire Transfer</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.transferType, transferType === 'zelle' && styles.selectedType]}
            onPress={() => setTransferType('zelle')}
          >
            <Zap color={transferType === 'zelle' ? '#FFFFFF' : '#666666'} size={16} />
            <Text style={[styles.transferTypeText, transferType !== 'zelle' && styles.inactiveText]}>Zelle®</Text>
          </TouchableOpacity>
        </View>

        {/* Minty Gateway API Status */}
        <View style={styles.apiStatus}>
          <CheckCircle color="#10B981" size={16} />
          <Text style={styles.apiStatusText}>Minty Gateway: Connected (Stripe • Sift • Supabase)</Text>
          <Text style={styles.apiStatusBadge}>Real-time Processing</Text>
        </View>

        <View style={styles.form}>
          {/* From Account */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>From Account</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={fromAccount}
                onValueChange={(itemValue) => setFromAccount(itemValue)}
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
              Available: {formatCurrency(availableBalance)}
            </Text>
          </View>

          {/* Transfer Arrow */}
          <View style={styles.arrowContainer}>
            <View style={styles.arrowCircle}>
              <ArrowDown color="#D4002A" size={20} />
            </View>
          </View>

          {/* Transfer Destination */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Transfer To</Text>
            <View style={styles.destinationToggle}>
              <TouchableOpacity 
                style={[styles.toggleOption, !isExternalTransfer && styles.activeToggle]}
                onPress={() => setIsExternalTransfer(false)}
              >
                <Text style={[styles.toggleText, !isExternalTransfer && styles.activeToggleText]}>My Accounts</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.toggleOption, isExternalTransfer && styles.activeToggle]}
                onPress={() => setIsExternalTransfer(true)}
              >
                <Text style={[styles.toggleText, isExternalTransfer && styles.activeToggleText]}>External Account</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* To Account or External Details */}
          {!isExternalTransfer ? (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>To Account</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={toAccount}
                  onValueChange={(itemValue) => setToAccount(itemValue)}
                  style={styles.picker}
                >
                  {mockAccounts
                    .filter(account => account.id !== fromAccount)
                    .map((account) => (
                    <Picker.Item
                      key={account.id}
                      label={getAccountDisplayName(account.id)}
                      value={account.id}
                    />
                  ))}
                </Picker>
              </View>
            </View>
          ) : (
            <View style={styles.externalAccountContainer}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Recipient Name</Text>
                <TextInput
                  style={styles.input}
                  value={recipientName}
                  onChangeText={setRecipientName}
                  placeholder="Enter recipient's full name"
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Account Number</Text>
                <TextInput
                  style={styles.input}
                  value={externalRecipient}
                  onChangeText={setExternalRecipient}
                  placeholder="Enter account number"
                  keyboardType="numeric"
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Routing Number</Text>
                <TextInput
                  style={styles.input}
                  value={routingNumber}
                  onChangeText={setRoutingNumber}
                  placeholder="Enter 9-digit routing number"
                  keyboardType="numeric"
                  maxLength={9}
                />
              </View>
            </View>
          )}

          {/* Amount */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Transfer Amount</Text>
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
            {/* Processing Priority */}
          {transferType === 'ach' && (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Processing Speed</Text>
              <View style={styles.priorityContainer}>
                <TouchableOpacity 
                  style={[styles.priorityOption, priority === 'standard' && styles.selectedPriority]}
                  onPress={() => setPriority('standard')}
                >
                  <Clock color={priority === 'standard' ? '#D4002A' : '#666666'} size={16} />
                  <Text style={[styles.priorityText, priority === 'standard' && styles.selectedPriorityText]}>Standard (FREE)</Text>
                  <Text style={styles.prioritySubtext}>1-3 business days</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.priorityOption, priority === 'express' && styles.selectedPriority]}
                  onPress={() => setPriority('express')}
                >
                  <Zap color={priority === 'express' ? '#D4002A' : '#666666'} size={16} />
                  <Text style={[styles.priorityText, priority === 'express' && styles.selectedPriorityText]}>Express ($3.00)</Text>
                  <Text style={styles.prioritySubtext}>Same business day</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          </View>

          {/* Enhanced Transfer Details */}
          <View style={styles.transferDetails}>
            <View style={styles.detailsHeader}>
              {getTransferDetails().icon}
              <Text style={styles.detailsTitle}>{getTransferDetails().method} Details</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Transfer method:</Text>
              <Text style={styles.detailValue}>{getTransferDetails().method}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Processing time:</Text>
              <Text style={styles.detailValue}>{getTransferDetails().time}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Transfer fee:</Text>
              <Text style={styles.detailValue}>{getTransferDetails().fee}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Daily limit:</Text>
              <Text style={styles.detailValue}>{getTransferDetails().limit}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Fraud protection:</Text>
              <View style={styles.fraudToggle}>
                <Switch
                  value={fraudCheckEnabled}
                  onValueChange={setFraudCheckEnabled}
                  trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
                  thumbColor={fraudCheckEnabled ? '#D4002A' : '#9CA3AF'}
                />
                <Text style={[styles.detailValue, { marginLeft: 8 }]}>
                  {fraudCheckEnabled ? 'Enabled' : 'Disabled'}
                </Text>
              </View>
            </View>
            {fraudCheckEnabled && (
              <View style={styles.securityNote}>
                <Shield color="#10B981" size={16} />
                <Text style={styles.securityNoteText}>
                  Enhanced fraud detection enabled. Large transfers may require additional verification.
                </Text>
              </View>
            )}
          </View>

          {/* Memo */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Memo (Optional)</Text>
            <TextInput
              style={styles.input}
              value={memo}
              onChangeText={setMemo}
              placeholder="Add a note for this transfer"
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Enhanced Transfer Button */}
          <CustomButton
            title={loading ? (
              fraudCheckEnabled ? 'Running Security Checks...' : 'Processing Transfer...'
            ) : (
              `Transfer ${amount ? formatCurrency(parseFloat(amount)) : ''} via ${getTransferDetails().method}`
            )}
            onPress={handleTransfer}
            disabled={loading || !amount || parseFloat(amount) <= 0}
            style={styles.transferButton}
          />
          
          {/* Risk Assessment */}
          {amount && parseFloat(amount) > 1000 && (
            <View style={styles.riskAssessment}>
              <AlertTriangle color="#F59E0B" size={16} />
              <Text style={styles.riskText}>
                Large transfer detected. Enhanced security verification may apply.
              </Text>
            </View>
          )}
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
  transferTypes: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  transferType: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  selectedType: {
    backgroundColor: '#D4002A',
  },
  transferTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  inactiveText: {
    color: '#666666',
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
  destinationToggle: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 4,
    marginTop: 8,
  },
  toggleOption: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeToggle: {
    backgroundColor: '#D4002A',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  activeToggleText: {
    color: '#FFFFFF',
  },
  externalAccountContainer: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  priorityContainer: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 12,
  },
  priorityOption: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  selectedPriority: {
    borderColor: '#D4002A',
    backgroundColor: '#FEF2F2',
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
    marginTop: 8,
  },
  selectedPriorityText: {
    color: '#D4002A',
  },
  prioritySubtext: {
    fontSize: 12,
    color: '#999999',
    marginTop: 4,
  },
  arrowCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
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
  transferOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  quickAmount: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4002A',
  },
  transferDetails: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666666',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  transferButton: {
    marginTop: 24,
  },
  balanceText: {
    fontSize: 14,
    color: '#059669',
    marginTop: 8,
    fontWeight: '500',
  },
  apiStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  apiStatusText: {
    fontSize: 13,
    color: '#065F46',
    fontWeight: '600',
    marginLeft: 8,
    flex: 1,
  },
  apiStatusBadge: {
    fontSize: 10,
    color: '#065F46',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    fontWeight: '600',
  },
  arrowContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  fraudToggle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#ECFDF5',
    padding: 12,
    borderRadius: 6,
    marginTop: 12,
  },
  securityNoteText: {
    fontSize: 12,
    color: '#065F46',
    marginLeft: 8,
    flex: 1,
  },
  riskAssessment: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    padding: 12,
    borderRadius: 6,
    marginTop: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  riskText: {
    fontSize: 12,
    color: '#92400E',
    marginLeft: 8,
    flex: 1,
  },
  historyContainer: {
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  historyIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  historyDetails: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  historyAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D4002A',
    marginTop: 2,
  },
  historyStatus: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
});