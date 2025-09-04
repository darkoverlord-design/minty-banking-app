import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { 
  Building2, 
  Users, 
  CreditCard, 
  TrendingUp, 
  FileText, 
  Shield, 
  DollarSign, 
  Globe, 
  Calculator,
  Briefcase,
  CheckCircle,
  Clock,
  ArrowRight,
  Zap
} from 'lucide-react-native';

export default function BusinessBankingScreen() {
  const [merchantServicesEnabled, setMerchantServicesEnabled] = useState(true);
  const [payrollEnabled, setPayrollEnabled] = useState(true);
  const [treasuryEnabled, setTreasuryEnabled] = useState(false);

  const handleBusinessService = (service: string) => {
    Alert.alert(
      'Business Service',
      `Accessing ${service} via Wells Fargo Commercial Gateway API`,
      [
        { text: 'Continue', onPress: () => {} },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Business Banking</Text>
          <Text style={styles.subtitle}>Commercial banking solutions for your business</Text>
        </View>

        {/* Business Account Overview */}
        <View style={styles.businessOverview}>
          <View style={styles.businessHeader}>
            <Building2 color="#D4002A" size={24} />
            <View style={styles.businessInfo}>
              <Text style={styles.businessName}>Johnson Tech Solutions LLC</Text>
              <Text style={styles.businessType}>Technology Services • EIN: 12-3456789</Text>
            </View>
          </View>
          
          <View style={styles.businessStats}>
            <View style={styles.businessStat}>
              <Text style={styles.businessStatLabel}>Monthly Revenue</Text>
              <Text style={styles.businessStatValue}>$47,892.34</Text>
              <Text style={styles.businessStatChange}>+12.3% vs last month</Text>
            </View>
            <View style={styles.businessStat}>
              <Text style={styles.businessStatLabel}>Cash Flow</Text>
              <Text style={styles.businessStatValue}>$23,456.78</Text>
              <Text style={styles.businessStatChange}>+5.8% improvement</Text>
            </View>
          </View>
        </View>

        {/* Business Accounts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Business Accounts</Text>
          
          <View style={styles.accountCard}>
            <View style={styles.accountHeader}>
              <DollarSign color="#D4002A" size={20} />
              <View style={styles.accountInfo}>
                <Text style={styles.accountTitle}>Business Checking</Text>
                <Text style={styles.accountNumber}>Account #5678901234</Text>
              </View>
            </View>
            <View style={styles.accountBalance}>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <Text style={styles.balanceAmount}>$87,542.19</Text>
            </View>
          </View>

          <View style={styles.accountCard}>
            <View style={styles.accountHeader}>
              <TrendingUp color="#D4002A" size={20} />
              <View style={styles.accountInfo}>
                <Text style={styles.accountTitle}>Business Savings</Text>
                <Text style={styles.accountNumber}>Account #9012345678</Text>
              </View>
            </View>
            <View style={styles.accountBalance}>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <Text style={styles.balanceAmount}>$234,567.89</Text>
            </View>
          </View>

          <View style={styles.accountCard}>
            <View style={styles.accountHeader}>
              <CreditCard color="#D4002A" size={20} />
              <View style={styles.accountInfo}>
                <Text style={styles.accountTitle}>Business Credit Line</Text>
                <Text style={styles.accountNumber}>Credit Line #3456789012</Text>
              </View>
            </View>
            <View style={styles.accountBalance}>
              <Text style={styles.balanceLabel}>Available Credit</Text>
              <Text style={styles.balanceAmount}>$75,000.00</Text>
            </View>
          </View>
        </View>

        {/* Business Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Business Services</Text>
          
          <View style={styles.serviceToggle}>
            <View style={styles.serviceToggleLeft}>
              <CreditCard color="#D4002A" size={20} />
              <View style={styles.serviceToggleInfo}>
                <Text style={styles.serviceToggleTitle}>Merchant Services</Text>
                <Text style={styles.serviceToggleSubtitle}>Accept credit card payments</Text>
              </View>
            </View>
            <Switch
              value={merchantServicesEnabled}
              onValueChange={setMerchantServicesEnabled}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={merchantServicesEnabled ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.serviceToggle}>
            <View style={styles.serviceToggleLeft}>
              <Users color="#D4002A" size={20} />
              <View style={styles.serviceToggleInfo}>
                <Text style={styles.serviceToggleTitle}>Payroll Services</Text>
                <Text style={styles.serviceToggleSubtitle}>Automated payroll processing</Text>
              </View>
            </View>
            <Switch
              value={payrollEnabled}
              onValueChange={setPayrollEnabled}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={payrollEnabled ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.serviceToggle}>
            <View style={styles.serviceToggleLeft}>
              <Shield color="#D4002A" size={20} />
              <View style={styles.serviceToggleInfo}>
                <Text style={styles.serviceToggleTitle}>Treasury Management</Text>
                <Text style={styles.serviceToggleSubtitle}>Advanced cash management</Text>
              </View>
            </View>
            <Switch
              value={treasuryEnabled}
              onValueChange={setTreasuryEnabled}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={treasuryEnabled ? '#D4002A' : '#9CA3AF'}
            />
          </View>
        </View>

        {/* Wells Fargo Commercial Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Wells Fargo Commercial Gateway</Text>
          
          <TouchableOpacity 
            style={styles.commercialService}
            onPress={() => handleBusinessService('Trade Finance')}
          >
            <Globe color="#D4002A" size={20} />
            <View style={styles.commercialServiceInfo}>
              <Text style={styles.commercialServiceTitle}>International Trade Finance</Text>
              <Text style={styles.commercialServiceSubtitle}>Letters of credit, trade financing</Text>
              <Text style={styles.commercialServiceStatus}>✓ Gateway API Enabled</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.commercialService}
            onPress={() => handleBusinessService('Cash Management')}
          >
            <Calculator color="#D4002A" size={20} />
            <View style={styles.commercialServiceInfo}>
              <Text style={styles.commercialServiceTitle}>Advanced Cash Management</Text>
              <Text style={styles.commercialServiceSubtitle}>Liquidity solutions, investment sweeps</Text>
              <Text style={styles.commercialServiceStatus}>✓ Real-time Processing</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.commercialService}
            onPress={() => handleBusinessService('Commercial Lending')}
          >
            <Briefcase color="#D4002A" size={20} />
            <View style={styles.commercialServiceInfo}>
              <Text style={styles.commercialServiceTitle}>Commercial Lending</Text>
              <Text style={styles.commercialServiceSubtitle}>Term loans, equipment financing, SBA</Text>
              <Text style={styles.commercialServiceStatus}>✓ Instant Pre-qualification</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.commercialService}
            onPress={() => handleBusinessService('Foreign Exchange')}
          >
            <Globe color="#D4002A" size={20} />
            <View style={styles.commercialServiceInfo}>
              <Text style={styles.commercialServiceTitle}>Foreign Exchange</Text>
              <Text style={styles.commercialServiceSubtitle}>Currency hedging, spot trading</Text>
              <Text style={styles.commercialServiceStatus}>✓ Live Market Rates</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.commercialService}
            onPress={() => handleBusinessService('Digital Banking')}
          >
            <Zap color="#D4002A" size={20} />
            <View style={styles.commercialServiceInfo}>
              <Text style={styles.commercialServiceTitle}>Digital Banking Platform</Text>
              <Text style={styles.commercialServiceSubtitle}>API banking, webhooks, automation</Text>
              <Text style={styles.commercialServiceStatus}>✓ Full API Access</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>
        </View>

        {/* Recent Business Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Business Activity</Text>
          
          <View style={styles.activityItem}>
            <CheckCircle color="#10B981" size={16} />
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>Payroll Processed</Text>
              <Text style={styles.activitySubtitle}>$23,456.78 • 12 employees • March 2024</Text>
            </View>
            <Text style={styles.activityTime}>2 hours ago</Text>
          </View>

          <View style={styles.activityItem}>
            <CheckCircle color="#10B981" size={16} />
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>Wire Transfer Completed</Text>
              <Text style={styles.activitySubtitle}>$15,000.00 to vendor payment</Text>
            </View>
            <Text style={styles.activityTime}>5 hours ago</Text>
          </View>

          <View style={styles.activityItem}>
            <Clock color="#F59E0B" size={16} />
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>Equipment Loan Application</Text>
              <Text style={styles.activitySubtitle}>$50,000 application under review</Text>
            </View>
            <Text style={styles.activityTime}>1 day ago</Text>
          </View>

          <View style={styles.activityItem}>
            <CheckCircle color="#10B981" size={16} />
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>Merchant Services Settlement</Text>
              <Text style={styles.activitySubtitle}>$8,947.23 credit card processing</Text>
            </View>
            <Text style={styles.activityTime}>2 days ago</Text>
          </View>
        </View>

        {/* Business Insights */}
        <View style={styles.insightsContainer}>
          <Text style={styles.sectionTitle}>Business Insights</Text>
          
          <View style={styles.insightCard}>
            <TrendingUp color="#10B981" size={20} />
            <View style={styles.insightInfo}>
              <Text style={styles.insightTitle}>Cash Flow Trend</Text>
              <Text style={styles.insightValue}>+15.7% improvement</Text>
              <Text style={styles.insightDesc}>Your cash flow has improved significantly this quarter</Text>
            </View>
          </View>

          <View style={styles.insightCard}>
            <Calculator color="#F59E0B" size={20} />
            <View style={styles.insightInfo}>
              <Text style={styles.insightTitle}>Payment Processing</Text>
              <Text style={styles.insightValue}>2.1% effective rate</Text>
              <Text style={styles.insightDesc}>Below industry average, saving you money</Text>
            </View>
          </View>

          <View style={styles.insightCard}>
            <Shield color="#3B82F6" size={20} />
            <View style={styles.insightInfo}>
              <Text style={styles.insightTitle}>Credit Utilization</Text>
              <Text style={styles.insightValue}>33% of available credit</Text>
              <Text style={styles.insightDesc}>Healthy utilization ratio for your business</Text>
            </View>
          </View>
        </View>

        {/* API Status */}
        <View style={styles.apiStatus}>
          <View style={styles.apiHeader}>
            <CheckCircle color="#10B981" size={16} />
            <Text style={styles.apiStatusText}>Minty Commercial Gateway: Connected (Stripe • Sift • Google • Supabase)</Text>
          </View>
          <Text style={styles.apiStatusSubtext}>Advanced business banking • Commercial lending • Treasury management • Trade finance</Text>
          <View style={styles.apiFeatures}>
            <Text style={styles.apiFeature}>✓ Real-time business banking</Text>
            <Text style={styles.apiFeature}>✓ Automated treasury management</Text>
            <Text style={styles.apiFeature}>✓ Commercial lending APIs</Text>
            <Text style={styles.apiFeature}>✓ International trade finance</Text>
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
  businessOverview: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  businessHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  businessInfo: {
    marginLeft: 16,
    flex: 1,
  },
  businessName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  businessType: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  businessStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  businessStat: {
    alignItems: 'center',
  },
  businessStatLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
  },
  businessStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D4002A',
    marginBottom: 2,
  },
  businessStatChange: {
    fontSize: 12,
    color: '#10B981',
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
  accountCard: {
    backgroundColor: '#F9FAFB',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  accountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  accountInfo: {
    marginLeft: 12,
    flex: 1,
  },
  accountTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  accountNumber: {
    fontSize: 14,
    color: '#666666',
  },
  accountBalance: {
    alignItems: 'flex-end',
  },
  balanceLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D4002A',
  },
  serviceToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  serviceToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  serviceToggleInfo: {
    marginLeft: 16,
    flex: 1,
  },
  serviceToggleTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  serviceToggleSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  commercialService: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  commercialServiceInfo: {
    marginLeft: 16,
    flex: 1,
  },
  commercialServiceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  commercialServiceSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  commercialServiceStatus: {
    fontSize: 12,
    color: '#10B981',
    marginTop: 4,
    fontWeight: '500',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  activityInfo: {
    marginLeft: 12,
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  activitySubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#999999',
  },
  insightsContainer: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingVertical: 8,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  insightInfo: {
    marginLeft: 16,
    flex: 1,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  insightValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4002A',
    marginBottom: 4,
  },
  insightDesc: {
    fontSize: 14,
    color: '#666666',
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