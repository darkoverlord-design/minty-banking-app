import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { Home, CreditCard, TrendingUp, DollarSign, Calculator, FileText, CheckCircle, Clock, ArrowRight } from 'lucide-react-native';

export default function LendingScreen() {
  const [selectedLoanType, setSelectedLoanType] = useState('personal');
  const [loanAmount, setLoanAmount] = useState('');
  const [creditScore, setCreditScore] = useState(742);

  const handleLoanApplication = (loanType: string) => {
    Alert.alert(
      'Loan Application',
      `Starting ${loanType} loan application via Wells Fargo Gateway Lending API`,
      [
        { text: 'Continue', onPress: () => {} },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleCreditCheck = () => {
    Alert.alert(
      'Credit Check',
      'Soft credit check performed via Wells Fargo Credit API. No impact on credit score.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Lending & Credit</Text>
          <Text style={styles.subtitle}>Loans, credit lines, and mortgage services</Text>
        </View>

        {/* Credit Score Section */}
        <View style={styles.creditScoreContainer}>
          <View style={styles.creditScoreHeader}>
            <TrendingUp color="#10B981" size={24} />
            <Text style={styles.creditScoreTitle}>Your Credit Score</Text>
          </View>
          <View style={styles.creditScoreDisplay}>
            <Text style={styles.creditScoreNumber}>{creditScore}</Text>
            <Text style={styles.creditScoreRange}>300-850</Text>
          </View>
          <View style={styles.creditScoreBar}>
            <View style={styles.creditScoreProgress} />
          </View>
          <Text style={styles.creditScoreStatus}>Excellent • Updated monthly via Wells Fargo Gateway</Text>
          <TouchableOpacity style={styles.creditScoreButton} onPress={handleCreditCheck}>
            <Text style={styles.creditScoreButtonText}>View Credit Report</Text>
          </TouchableOpacity>
        </View>

        {/* Current Loans & Credit */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Current Loans & Credit</Text>
          
          <View style={styles.loanCard}>
            <View style={styles.loanHeader}>
              <Home color="#D4002A" size={20} />
              <View style={styles.loanInfo}>
                <Text style={styles.loanTitle}>Home Mortgage</Text>
                <Text style={styles.loanNumber}>Loan #1234567890</Text>
              </View>
            </View>
            <View style={styles.loanDetails}>
              <View style={styles.loanStat}>
                <Text style={styles.loanStatLabel}>Balance</Text>
                <Text style={styles.loanStatValue}>$234,567.89</Text>
              </View>
              <View style={styles.loanStat}>
                <Text style={styles.loanStatLabel}>Monthly Payment</Text>
                <Text style={styles.loanStatValue}>$1,847.23</Text>
              </View>
              <View style={styles.loanStat}>
                <Text style={styles.loanStatLabel}>Interest Rate</Text>
                <Text style={styles.loanStatValue}>3.25% APR</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.loanAction}>
              <Text style={styles.loanActionText}>Make Payment</Text>
              <ArrowRight color="#D4002A" size={16} />
            </TouchableOpacity>
          </View>

          <View style={styles.loanCard}>
            <View style={styles.loanHeader}>
              <CreditCard color="#D4002A" size={20} />
              <View style={styles.loanInfo}>
                <Text style={styles.loanTitle}>Personal Line of Credit</Text>
                <Text style={styles.loanNumber}>Account #9876543210</Text>
              </View>
            </View>
            <View style={styles.loanDetails}>
              <View style={styles.loanStat}>
                <Text style={styles.loanStatLabel}>Available Credit</Text>
                <Text style={styles.loanStatValue}>$8,500.00</Text>
              </View>
              <View style={styles.loanStat}>
                <Text style={styles.loanStatLabel}>Current Balance</Text>
                <Text style={styles.loanStatValue}>$1,500.00</Text>
              </View>
              <View style={styles.loanStat}>
                <Text style={styles.loanStatLabel}>Interest Rate</Text>
                <Text style={styles.loanStatValue}>9.99% APR</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.loanAction}>
              <Text style={styles.loanActionText}>Access Funds</Text>
              <ArrowRight color="#D4002A" size={16} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Loan Application */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Apply for New Loan</Text>
          
          <View style={styles.loanTypeSelector}>
            <TouchableOpacity 
              style={[styles.loanTypeOption, selectedLoanType === 'personal' && styles.selectedLoanType]}
              onPress={() => setSelectedLoanType('personal')}
            >
              <DollarSign color={selectedLoanType === 'personal' ? '#FFFFFF' : '#666666'} size={18} />
              <Text style={[styles.loanTypeText, selectedLoanType === 'personal' && styles.selectedLoanTypeText]}>
                Personal Loan
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.loanTypeOption, selectedLoanType === 'auto' && styles.selectedLoanType]}
              onPress={() => setSelectedLoanType('auto')}
            >
              <DollarSign color={selectedLoanType === 'auto' ? '#FFFFFF' : '#666666'} size={18} />
              <Text style={[styles.loanTypeText, selectedLoanType === 'auto' && styles.selectedLoanTypeText]}>
                Auto Loan
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.loanTypeOption, selectedLoanType === 'home' && styles.selectedLoanType]}
              onPress={() => setSelectedLoanType('home')}
            >
              <Home color={selectedLoanType === 'home' ? '#FFFFFF' : '#666666'} size={18} />
              <Text style={[styles.loanTypeText, selectedLoanType === 'home' && styles.selectedLoanTypeText]}>
                Home Loan
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.loanAmountContainer}>
            <Text style={styles.inputLabel}>Loan Amount</Text>
            <View style={styles.amountInputContainer}>
              <Text style={styles.dollarSign}>$</Text>
              <TextInput
                style={styles.amountInput}
                value={loanAmount}
                onChangeText={setLoanAmount}
                placeholder="Enter amount"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.loanEstimate}>
            <Text style={styles.estimateTitle}>Estimated Terms</Text>
            <View style={styles.estimateRow}>
              <Text style={styles.estimateLabel}>Interest Rate:</Text>
              <Text style={styles.estimateValue}>5.99% - 15.99% APR</Text>
            </View>
            <View style={styles.estimateRow}>
              <Text style={styles.estimateLabel}>Term Options:</Text>
              <Text style={styles.estimateValue}>12 - 84 months</Text>
            </View>
            <View style={styles.estimateRow}>
              <Text style={styles.estimateLabel}>Est. Monthly Payment:</Text>
              <Text style={styles.estimateValue}>
                {loanAmount ? `$${(parseFloat(loanAmount) * 0.02).toFixed(2)}` : '--'}
              </Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.applyButton}
            onPress={() => handleLoanApplication(selectedLoanType)}
          >
            <Text style={styles.applyButtonText}>Apply Now</Text>
          </TouchableOpacity>
        </View>

        {/* Wells Fargo Lending Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Wells Fargo Lending Services</Text>
          
          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => Alert.alert('Mortgage Services', 'Access comprehensive mortgage solutions via Wells Fargo Gateway')}
          >
            <Home color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Mortgage & Home Equity</Text>
              <Text style={styles.serviceSubtitle}>Purchase, refinance, HELOC options</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => Alert.alert('Auto Loans', 'Competitive auto financing via Gateway API')}
          >
            <DollarSign color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Auto Financing</Text>
              <Text style={styles.serviceSubtitle}>New & used car loans, leasing</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => Alert.alert('Student Loans', 'Educational financing solutions')}
          >
            <FileText color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Student Loans</Text>
              <Text style={styles.serviceSubtitle}>Private student loan options</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => Alert.alert('Business Loans', 'Commercial lending solutions')}
          >
            <TrendingUp color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Business Lending</Text>
              <Text style={styles.serviceSubtitle}>Equipment, SBA, commercial loans</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => Alert.alert('Loan Calculator', 'Calculate payments and terms')}
          >
            <Calculator color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Loan Calculator</Text>
              <Text style={styles.serviceSubtitle}>Calculate payments and terms</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>
        </View>

        {/* Application Status */}
        <View style={styles.applicationStatus}>
          <Text style={styles.statusTitle}>Recent Applications</Text>
          
          <View style={styles.statusItem}>
            <Clock color="#F59E0B" size={16} />
            <View style={styles.statusInfo}>
              <Text style={styles.statusType}>Personal Loan Application</Text>
              <Text style={styles.statusText}>Under review • Application ID: WFL2024001</Text>
            </View>
          </View>
          
          <View style={styles.statusItem}>
            <CheckCircle color="#10B981" size={16} />
            <View style={styles.statusInfo}>
              <Text style={styles.statusType}>Auto Loan Pre-approval</Text>
              <Text style={styles.statusText}>Approved • Valid for 90 days</Text>
            </View>
          </View>
        </View>

        {/* Gateway API Status */}
        <View style={styles.apiStatus}>
          <View style={styles.apiHeader}>
            <CheckCircle color="#10B981" size={16} />
            <Text style={styles.apiStatusText}>Wells Fargo Lending API: Connected</Text>
          </View>
          <Text style={styles.apiStatusSubtext}>Real-time loan processing • Credit score monitoring • Instant pre-qualification</Text>
          <View style={styles.apiFeatures}>
            <Text style={styles.apiFeature}>✓ Real-time loan applications</Text>
            <Text style={styles.apiFeature}>✓ Instant credit decisions</Text>
            <Text style={styles.apiFeature}>✓ Automated underwriting</Text>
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
    color: '#666666',
  },
  creditScoreContainer: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  creditScoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  creditScoreTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 12,
  },
  creditScoreDisplay: {
    alignItems: 'center',
    marginBottom: 16,
  },
  creditScoreNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#10B981',
  },
  creditScoreRange: {
    fontSize: 14,
    color: '#666666',
  },
  creditScoreBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 12,
  },
  creditScoreProgress: {
    width: '75%',
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  creditScoreStatus: {
    fontSize: 14,
    color: '#10B981',
    textAlign: 'center',
    marginBottom: 16,
  },
  creditScoreButton: {
    backgroundColor: '#D4002A',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  creditScoreButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  loanCard: {
    backgroundColor: '#F9FAFB',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  loanHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  loanInfo: {
    marginLeft: 12,
    flex: 1,
  },
  loanTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  loanNumber: {
    fontSize: 14,
    color: '#666666',
  },
  loanDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  loanStat: {
    alignItems: 'center',
  },
  loanStatLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
  },
  loanStatValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  loanAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 6,
  },
  loanActionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4002A',
    marginRight: 8,
  },
  loanTypeSelector: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  loanTypeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectedLoanType: {
    backgroundColor: '#D4002A',
    borderColor: '#D4002A',
  },
  loanTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
    marginLeft: 8,
  },
  selectedLoanTypeText: {
    color: '#FFFFFF',
  },
  loanAmountContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  dollarSign: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666666',
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  loanEstimate: {
    backgroundColor: '#F9FAFB',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  estimateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  estimateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  estimateLabel: {
    fontSize: 14,
    color: '#666666',
  },
  estimateValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  applyButton: {
    backgroundColor: '#D4002A',
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  serviceInfo: {
    marginLeft: 16,
    flex: 1,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  serviceSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  applicationStatus: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    padding: 16,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  statusInfo: {
    marginLeft: 12,
    flex: 1,
  },
  statusType: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  statusText: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  apiStatus: {
    backgroundColor: '#ECFDF5',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  apiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  apiStatusText: {
    fontSize: 14,
    color: '#065F46',
    fontWeight: '600',
    marginLeft: 8,
  },
  apiStatusSubtext: {
    fontSize: 12,
    color: '#047857',
    marginBottom: 8,
  },
  apiFeatures: {
    marginTop: 4,
  },
  apiFeature: {
    fontSize: 11,
    color: '#047857',
    marginBottom: 2,
  },
});