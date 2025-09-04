import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { AccountCard } from '@/components/AccountCard';
import { TransactionItem } from '@/components/TransactionItem';
import { mockAccounts, mockTransactions } from '@/data/mockData';
import { formatCurrency } from '@/utils/formatters';
import { Plus, Eye, EyeOff, ArrowLeftRight, Receipt, Wifi, WifiOff, Shield, AlertTriangle, TrendingUp } from 'lucide-react-native';

export default function DashboardScreen() {
  const { user } = useAuth();
  const [showBalances, setShowBalances] = React.useState(true);
  const [apiStatus, setApiStatus] = React.useState('connected');
  const [lastUpdate, setLastUpdate] = React.useState(new Date());
  const [fraudAlerts, setFraudAlerts] = React.useState(1);
  const [realTimeEnabled, setRealTimeEnabled] = React.useState(true);

  // Simulate real-time data updates
  React.useEffect(() => {
    if (!realTimeEnabled) return;
    
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      // Simulate occasional connection issues
      if (Math.random() < 0.05) {
        setApiStatus('reconnecting');
        setTimeout(() => setApiStatus('connected'), 2000);
      }
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [realTimeEnabled]);

  const getApiStatusColor = () => {
    switch (apiStatus) {
      case 'connected': return '#10B981';
      case 'reconnecting': return '#F59E0B';
      case 'disconnected': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getApiStatusIcon = () => {
    switch (apiStatus) {
      case 'connected': return <Wifi color="#065F46" size={16} />;
      case 'reconnecting': return <WifiOff color="#92400E" size={16} />;
      case 'disconnected': return <WifiOff color="#991B1B" size={16} />;
      default: return <WifiOff color="#4B5563" size={16} />;
    }
  };

  const totalBalance = mockAccounts
    .filter(account => account.type !== 'credit')
    .reduce((sum, account) => sum + account.balance, 0);

  const recentTransactions = mockTransactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good afternoon,</Text>
            <Text style={styles.userName}>{user?.firstName}</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowBalances(!showBalances)}
            >
              {showBalances ? (
                <Eye color="#666666" size={24} />
              ) : (
                <EyeOff color="#666666" size={24} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Alerts Banner */}
        <View style={styles.alertBanner}>
          <Text style={styles.alertText}>🛡️ Security: Enable biometric login for faster access</Text>
        </View>

        {/* Enhanced API Status Banner */}
        <View style={[styles.apiStatusBanner, { borderLeftColor: getApiStatusColor() }]}>
          <View style={styles.apiStatusHeader}>
            {getApiStatusIcon()}
            <Text style={[styles.apiStatusText, { color: apiStatus === 'connected' ? '#065F46' : '#92400E' }]}>
              Minty Gateway: {apiStatus.charAt(0).toUpperCase() + apiStatus.slice(1)} (Stripe • Sift • Google • Supabase)
            </Text>
          </View>
          <Text style={styles.apiStatusSubtext}>
            {apiStatus === 'connected' 
              ? `Last updated: ${lastUpdate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
              : apiStatus === 'reconnecting' 
              ? 'Reconnecting to Gateway...'
              : 'Connection lost - using cached data'
            }
          </Text>
          {realTimeEnabled && (
            <View style={styles.realTimeIndicator}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          )}
        </View>

        {/* Fraud & Security Alerts */}
        {fraudAlerts > 0 && (
          <TouchableOpacity 
            style={styles.fraudAlertBanner}
            onPress={() => Alert.alert(
              'Security Alert', 
              'Unusual transaction detected on your Checking account. Review pending transactions.',
              [{ text: 'Review', onPress: () => {} }, { text: 'Dismiss', onPress: () => setFraudAlerts(0) }]
            )}
          >
            <View style={styles.fraudAlertContent}>
              <Shield color="#B91C1C" size={20} />
              <Text style={styles.fraudAlertText}>
                {fraudAlerts} Security Alert{fraudAlerts > 1 ? 's' : ''} - Tap to review
              </Text>
            </View>
            <AlertTriangle color="#B91C1C" size={16} />
          </TouchableOpacity>
        )}

        {/* Total Balance with Real-time Streaming */}
        <View style={styles.totalBalanceContainer}>
          <View style={styles.balanceHeader}>
            <Text style={styles.totalBalanceLabel}>Total Balance in Deposit Accounts</Text>
            {realTimeEnabled && apiStatus === 'connected' && (
              <View style={styles.streamingIndicator}>
                <View style={styles.streamingDot} />
                <Text style={styles.streamingText}>Streaming</Text>
              </View>
            )}
          </View>
          <Text style={styles.totalBalance}>
            {showBalances ? formatCurrency(totalBalance) : '••••••'}
          </Text>
          <View style={styles.balanceFooter}>
            <Text style={styles.balanceSubtext}>
              {realTimeEnabled 
                ? `Live as of ${lastUpdate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                : `As of ${new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}`
              }
            </Text>
            <TouchableOpacity onPress={() => setRealTimeEnabled(!realTimeEnabled)}>
              <Text style={styles.toggleRealTime}>
                {realTimeEnabled ? 'Disable Live' : 'Enable Live'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickAction}>
              <View style={styles.quickActionIcon}>
                <Plus color="#00875B" size={24} />
              </View>
              <Text style={styles.quickActionText}>Mobile Deposit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <View style={styles.quickActionIcon}>
                <ArrowLeftRight color="#00875B" size={24} />
              </View>
              <Text style={styles.quickActionText}>Zelle®</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <View style={styles.quickActionIcon}>
                <Receipt color="#00875B" size={24} />
              </View>
              <Text style={styles.quickActionText}>Pay Bills</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <View style={styles.quickActionIcon}>
                <Text style={styles.quickActionIconText}>ACH</Text>
              </View>
              <Text style={styles.quickActionText}>Wire Transfer</Text>
            </TouchableOpacity>
          </View>
          
          {/* Secondary Actions */}
          <View style={styles.secondaryActions}>
            <TouchableOpacity style={styles.secondaryAction}>
              <Text style={styles.secondaryActionText}>📍 ATM/Branch Locator</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryAction}>
              <Text style={styles.secondaryActionText}>💳 Card Controls</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryAction}>
              <Text style={styles.secondaryActionText}>📊 Credit Score</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Accounts */}
        <View style={styles.accountsContainer}>
          <Text style={styles.sectionTitle}>Your Accounts</Text>
          {mockAccounts.map((account) => (
            <AccountCard
              key={account.id}
              account={{
                ...account,
                balance: showBalances ? account.balance : 0,
              }}
            />
          ))}
        </View>

        {/* Real-time Transaction Stream */}
        <View style={styles.transactionsContainer}>
          <View style={styles.transactionsHeader}>
            <View style={styles.transactionsTitle}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
              {realTimeEnabled && (
                <View style={styles.transactionStreamIndicator}>
                  <TrendingUp color="#10B981" size={16} />
                  <Text style={styles.streamingIndicatorText}>Live Stream</Text>
                </View>
              )}
            </View>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.transactionsList}>
            {recentTransactions.map((transaction) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
              />
            ))}
          </View>
          {realTimeEnabled && (
            <View style={styles.streamFooter}>
              <Text style={styles.streamFooterText}>
                🔄 Monitoring all accounts for new transactions
              </Text>
            </View>
          )}
        </View>

        {/* Minty Gateway Services */}
        <View style={styles.gatewayServicesContainer}>
          <Text style={styles.sectionTitle}>Minty Gateway Services</Text>
          <View style={styles.gatewayServicesList}>
            <TouchableOpacity style={styles.gatewayService}>
              <Text style={styles.gatewayServiceIcon}>💳</Text>
              <View style={styles.gatewayServiceInfo}>
                <Text style={styles.gatewayServiceTitle}>Stripe Card Services API</Text>
                <Text style={styles.gatewayServiceDesc}>Payment processing, card management, subscriptions</Text>
                <Text style={styles.gatewayServiceStatus}>✓ Connected to Stripe</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.gatewayService}>
              <Text style={styles.gatewayServiceIcon}>🔒</Text>
              <View style={styles.gatewayServiceInfo}>
                <Text style={styles.gatewayServiceTitle}>Sift Fraud Protection API</Text>
                <Text style={styles.gatewayServiceDesc}>ML-powered fraud detection and prevention</Text>
                <Text style={styles.gatewayServiceStatus}>✓ Connected to Sift</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.gatewayService}>
              <Text style={styles.gatewayServiceIcon}>📍</Text>
              <View style={styles.gatewayServiceInfo}>
                <Text style={styles.gatewayServiceTitle}>Google Maps Location API</Text>
                <Text style={styles.gatewayServiceDesc}>ATM/branch finder and location services</Text>
                <Text style={styles.gatewayServiceStatus}>✓ Connected to Google Maps</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.gatewayService}>
              <Text style={styles.gatewayServiceIcon}>⚡</Text>
              <View style={styles.gatewayServiceInfo}>
                <Text style={styles.gatewayServiceTitle}>Supabase Real-Time API</Text>
                <Text style={styles.gatewayServiceDesc}>Live transactions and instant notifications</Text>
                <Text style={styles.gatewayServiceStatus}>✓ Connected to Supabase</Text>
              </View>
            </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    color: '#666666',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 4,
  },
  eyeButton: {
    padding: 8,
  },
  alertBanner: {
    backgroundColor: '#FEF3C7',
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 4,
  },
  alertText: {
    fontSize: 14,
    color: '#92400E',
  },
  apiStatusBanner: {
    backgroundColor: '#ECFDF5',
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 4,
  },
  apiStatusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  apiStatusText: {
    fontSize: 13,
    color: '#065F46',
    fontWeight: '600',
    marginLeft: 8,
  },
  apiStatusSubtext: {
    fontSize: 11,
    color: '#047857',
    marginTop: 2,
  },
  realTimeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    right: 12,
    top: 12,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    marginRight: 4,
  },
  liveText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#065F46',
  },
  fraudAlertBanner: {
    backgroundColor: '#FEF2F2',
    borderLeftWidth: 4,
    borderLeftColor: '#EF4444',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fraudAlertContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  fraudAlertText: {
    fontSize: 14,
    color: '#B91C1C',
    fontWeight: '600',
    marginLeft: 8,
  },
  totalBalanceContainer: {
    backgroundColor: '#00875B',
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 8,
  },
  totalBalanceLabel: {
    fontSize: 14,
    color: '#FFB3C1',
    textAlign: 'center',
  },
  streamingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  streamingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 4,
  },
  streamingText: {
    fontSize: 10,
    color: '#FFB3C1',
    fontWeight: '600',
  },
  balanceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: 8,
  },
  toggleRealTime: {
    fontSize: 12,
    color: '#FFB3C1',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  totalBalance: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  balanceSubtext: {
    fontSize: 12,
    color: '#FFB3C1',
    marginTop: 4,
  },
  quickActionsContainer: {
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionIconText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#D4002A',
  },
  secondaryActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  secondaryAction: {
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    flex: 1,
    marginHorizontal: 2,
  },
  secondaryActionText: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
  servicesContainer: {
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    paddingTop: 24,
    paddingHorizontal: 16,
  },
  servicesList: {
    marginTop: 8,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  serviceIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  serviceSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  serviceArrow: {
    fontSize: 18,
    color: '#999999',
  },
  insightsContainer: {
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  insightCard: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  insightAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D4002A',
    marginBottom: 4,
  },
  insightChange: {
    fontSize: 12,
    color: '#666666',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginVertical: 8,
  },
  progressFill: {
    width: '85%',
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  insightProgress: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '500',
  },
  quickActionText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  accountsContainer: {
    padding: 24,
  },
  transactionsContainer: {
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  transactionsTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionStreamIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  streamingIndicatorText: {
    fontSize: 10,
    color: '#065F46',
    fontWeight: '600',
    marginLeft: 4,
  },
  streamFooter: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  streamFooterText: {
    fontSize: 12,
    color: '#666666',
    fontStyle: 'italic',
  },
  gatewayServicesContainer: {
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  gatewayServicesList: {
    marginTop: 8,
  },
  gatewayService: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  gatewayServiceIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  gatewayServiceInfo: {
    flex: 1,
  },
  gatewayServiceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  gatewayServiceDesc: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  gatewayServiceStatus: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    marginTop: 4,
  },
  viewAllText: {
    color: '#D4002A',
    fontSize: 16,
    fontWeight: '600',
  },
  transactionsList: {
    marginTop: 8,
  },
});