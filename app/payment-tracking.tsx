import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  TextInput,
} from 'react-native';
import { 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Bell,
  Send,
  ArrowRight,
  Search,
  Filter,
  Smartphone,
  Mail,
  MessageSquare,
  Globe,
  DollarSign,
  CreditCard,
  Building2,
  Users,
  Eye,
  RefreshCw
} from 'lucide-react-native';

export default function PaymentTrackingScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [realTimeTracking, setRealTimeTracking] = useState(true);

  const handleTrackPayment = (paymentId: string) => {
    Alert.alert(
      'Payment Details',
      `Tracking payment ${paymentId} via Wells Fargo Gateway Tracking API`,
      [
        { text: 'View Details', onPress: () => {} },
        { text: 'Close', style: 'cancel' }
      ]
    );
  };

  const handleNotificationSettings = () => {
    Alert.alert(
      'Notification Settings',
      'Configure payment notification preferences',
      [
        { text: 'Save', onPress: () => {} },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#10B981';
      case 'processing': return '#F59E0B';
      case 'pending': return '#3B82F6';
      case 'failed': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle color="#10B981" size={16} />;
      case 'processing': return <Clock color="#F59E0B" size={16} />;
      case 'pending': return <Clock color="#3B82F6" size={16} />;
      case 'failed': return <XCircle color="#EF4444" size={16} />;
      default: return <Clock color="#6B7280" size={16} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Payment Tracking</Text>
          <Text style={styles.subtitle}>Monitor and track all your payments in real-time</Text>
        </View>

        {/* Real-time Dashboard */}
        <View style={styles.trackingDashboard}>
          <View style={styles.dashboardHeader}>
            <RefreshCw color="#D4002A" size={20} />
            <Text style={styles.dashboardTitle}>Real-time Payment Status</Text>
          </View>
          
          <View style={styles.dashboardStats}>
            <View style={styles.dashboardStat}>
              <Text style={styles.dashboardStatValue}>12</Text>
              <Text style={styles.dashboardStatLabel}>Active Payments</Text>
            </View>
            <View style={styles.dashboardStat}>
              <Text style={styles.dashboardStatValue}>$47,892</Text>
              <Text style={styles.dashboardStatLabel}>Total Processing</Text>
            </View>
            <View style={styles.dashboardStat}>
              <Text style={styles.dashboardStatValue}>99.2%</Text>
              <Text style={styles.dashboardStatLabel}>Success Rate</Text>
            </View>
          </View>

          {realTimeTracking && (
            <View style={styles.liveIndicator}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>LIVE TRACKING ACTIVE</Text>
            </View>
          )}
        </View>

        {/* Search and Filters */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Search color="#666666" size={20} />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search payments by ID, amount, or recipient"
              placeholderTextColor="#999999"
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Filter color="#D4002A" size={20} />
          </TouchableOpacity>
        </View>

        {/* Recent Payments */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Payments</Text>
          
          <View style={styles.paymentItem}>
            <View style={styles.paymentHeader}>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentId}>WF-2024-003721</Text>
                <Text style={styles.paymentType}>ACH Transfer</Text>
              </View>
              <View style={styles.paymentStatus}>
                {getStatusIcon('processing')}
                <Text style={[styles.statusText, { color: getStatusColor('processing') }]}>Processing</Text>
              </View>
            </View>
            <View style={styles.paymentDetails}>
              <Text style={styles.paymentAmount}>$2,500.00</Text>
              <Text style={styles.paymentRecipient}>To: Johnson Tech Solutions LLC</Text>
              <Text style={styles.paymentTime}>Initiated: Today, 2:15 PM</Text>
              <Text style={styles.paymentEta}>ETA: Tomorrow, 9:00 AM</Text>
            </View>
            <TouchableOpacity 
              style={styles.trackButton}
              onPress={() => handleTrackPayment('WF-2024-003721')}
            >
              <Eye color="#D4002A" size={16} />
              <Text style={styles.trackButtonText}>Track Payment</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paymentItem}>
            <View style={styles.paymentHeader}>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentId}>WF-2024-003720</Text>
                <Text style={styles.paymentType}>Wire Transfer</Text>
              </View>
              <View style={styles.paymentStatus}>
                {getStatusIcon('completed')}
                <Text style={[styles.statusText, { color: getStatusColor('completed') }]}>Completed</Text>
              </View>
            </View>
            <View style={styles.paymentDetails}>
              <Text style={styles.paymentAmount}>$15,000.00</Text>
              <Text style={styles.paymentRecipient}>To: ABC Manufacturing Corp</Text>
              <Text style={styles.paymentTime}>Completed: Today, 11:30 AM</Text>
              <Text style={styles.paymentEta}>Reference: WIRE123456789</Text>
            </View>
            <TouchableOpacity 
              style={styles.trackButton}
              onPress={() => handleTrackPayment('WF-2024-003720')}
            >
              <Eye color="#D4002A" size={16} />
              <Text style={styles.trackButtonText}>View Details</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paymentItem}>
            <View style={styles.paymentHeader}>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentId}>WF-2024-003719</Text>
                <Text style={styles.paymentType}>Bill Payment</Text>
              </View>
              <View style={styles.paymentStatus}>
                {getStatusIcon('failed')}
                <Text style={[styles.statusText, { color: getStatusColor('failed') }]}>Failed</Text>
              </View>
            </View>
            <View style={styles.paymentDetails}>
              <Text style={styles.paymentAmount}>$1,247.83</Text>
              <Text style={styles.paymentRecipient}>To: Pacific Gas & Electric</Text>
              <Text style={styles.paymentTime}>Failed: Yesterday, 3:45 PM</Text>
              <Text style={styles.paymentEta}>Reason: Insufficient funds</Text>
            </View>
            <TouchableOpacity 
              style={[styles.trackButton, styles.retryButton]}
              onPress={() => Alert.alert('Retry Payment', 'Would you like to retry this payment?')}
            >
              <RefreshCw color="#FFFFFF" size={16} />
              <Text style={styles.retryButtonText}>Retry Payment</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paymentItem}>
            <View style={styles.paymentHeader}>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentId}>WF-2024-003718</Text>
                <Text style={styles.paymentType}>Zelle Transfer</Text>
              </View>
              <View style={styles.paymentStatus}>
                {getStatusIcon('pending')}
                <Text style={[styles.statusText, { color: getStatusColor('pending') }]}>Pending</Text>
              </View>
            </View>
            <View style={styles.paymentDetails}>
              <Text style={styles.paymentAmount}>$500.00</Text>
              <Text style={styles.paymentRecipient}>To: Sarah Johnson</Text>
              <Text style={styles.paymentTime}>Initiated: Yesterday, 6:20 PM</Text>
              <Text style={styles.paymentEta}>Waiting for recipient acceptance</Text>
            </View>
            <TouchableOpacity 
              style={styles.trackButton}
              onPress={() => handleTrackPayment('WF-2024-003718')}
            >
              <Eye color="#D4002A" size={16} />
              <Text style={styles.trackButtonText}>Track Payment</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notification Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notification Preferences</Text>
          
          <View style={styles.notificationItem}>
            <View style={styles.notificationLeft}>
              <Smartphone color="#D4002A" size={20} />
              <View style={styles.notificationInfo}>
                <Text style={styles.notificationTitle}>Push Notifications</Text>
                <Text style={styles.notificationSubtitle}>Instant mobile alerts</Text>
              </View>
            </View>
            <Switch
              value={pushNotifications}
              onValueChange={setPushNotifications}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={pushNotifications ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.notificationItem}>
            <View style={styles.notificationLeft}>
              <Mail color="#D4002A" size={20} />
              <View style={styles.notificationInfo}>
                <Text style={styles.notificationTitle}>Email Notifications</Text>
                <Text style={styles.notificationSubtitle}>Detailed email updates</Text>
              </View>
            </View>
            <Switch
              value={emailNotifications}
              onValueChange={setEmailNotifications}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={emailNotifications ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.notificationItem}>
            <View style={styles.notificationLeft}>
              <MessageSquare color="#D4002A" size={20} />
              <View style={styles.notificationInfo}>
                <Text style={styles.notificationTitle}>SMS Notifications</Text>
                <Text style={styles.notificationSubtitle}>Text message alerts</Text>
              </View>
            </View>
            <Switch
              value={smsNotifications}
              onValueChange={setSmsNotifications}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={smsNotifications ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.notificationItem}>
            <View style={styles.notificationLeft}>
              <RefreshCw color="#D4002A" size={20} />
              <View style={styles.notificationInfo}>
                <Text style={styles.notificationTitle}>Real-time Tracking</Text>
                <Text style={styles.notificationSubtitle}>Live payment status updates</Text>
              </View>
            </View>
            <Switch
              value={realTimeTracking}
              onValueChange={setRealTimeTracking}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={realTimeTracking ? '#D4002A' : '#9CA3AF'}
            />
          </View>
        </View>

        {/* Payment Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Categories</Text>
          
          <TouchableOpacity style={styles.categoryItem}>
            <DollarSign color="#D4002A" size={20} />
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryTitle}>ACH Transfers</Text>
              <Text style={styles.categoryCount}>8 active payments</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <Globe color="#D4002A" size={20} />
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryTitle}>Wire Transfers</Text>
              <Text style={styles.categoryCount}>2 active payments</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <CreditCard color="#D4002A" size={20} />
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryTitle}>Bill Payments</Text>
              <Text style={styles.categoryCount}>5 scheduled payments</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <Send color="#D4002A" size={20} />
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryTitle}>Zelle Transfers</Text>
              <Text style={styles.categoryCount}>3 pending payments</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <Building2 color="#D4002A" size={20} />
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryTitle}>Business Payments</Text>
              <Text style={styles.categoryCount}>12 active payments</Text>
            </View>
            <ArrowRight color="#999999" size={20} />
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.quickActionGrid}>
            <TouchableOpacity style={styles.quickActionItem}>
              <Bell color="#D4002A" size={24} />
              <Text style={styles.quickActionText}>Alert Settings</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionItem}>
              <RefreshCw color="#D4002A" size={24} />
              <Text style={styles.quickActionText}>Refresh Status</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionItem}>
              <Send color="#D4002A" size={24} />
              <Text style={styles.quickActionText}>New Payment</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionItem}>
              <Eye color="#D4002A" size={24} />
              <Text style={styles.quickActionText}>View History</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* API Status */}
        <View style={styles.apiStatus}>
          <View style={styles.apiHeader}>
            <CheckCircle color="#10B981" size={16} />
            <Text style={styles.apiStatusText}>Wells Fargo Payment Gateway: Connected</Text>
          </View>
          <Text style={styles.apiStatusSubtext}>Real-time payment tracking • Instant notifications • Advanced monitoring • Global payment network</Text>
          <View style={styles.apiFeatures}>
            <Text style={styles.apiFeature}>✓ Real-time payment status tracking</Text>
            <Text style={styles.apiFeature}>✓ Instant notification delivery</Text>
            <Text style={styles.apiFeature}>✓ Multi-channel alert system</Text>
            <Text style={styles.apiFeature}>✓ Advanced payment analytics</Text>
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
  trackingDashboard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  dashboardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  dashboardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 12,
  },
  dashboardStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dashboardStat: {
    alignItems: 'center',
  },
  dashboardStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D4002A',
    marginBottom: 4,
  },
  dashboardStatLabel: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECFDF5',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 8,
  },
  liveText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#065F46',
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    marginLeft: 12,
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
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
  paymentItem: {
    backgroundColor: '#F9FAFB',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  paymentType: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  paymentStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  paymentDetails: {
    marginBottom: 16,
  },
  paymentAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D4002A',
    marginBottom: 4,
  },
  paymentRecipient: {
    fontSize: 14,
    color: '#111827',
    marginBottom: 2,
  },
  paymentTime: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 2,
  },
  paymentEta: {
    fontSize: 12,
    color: '#666666',
  },
  trackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D4002A',
  },
  trackButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4002A',
    marginLeft: 8,
  },
  retryButton: {
    backgroundColor: '#D4002A',
    borderColor: '#D4002A',
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  notificationLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  notificationInfo: {
    marginLeft: 16,
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  notificationSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  categoryInfo: {
    marginLeft: 16,
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  categoryCount: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  quickActions: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingVertical: 8,
  },
  quickActionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  quickActionItem: {
    width: '48%',
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 12,
    marginHorizontal: '1%',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginTop: 8,
    textAlign: 'center',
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