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
} from 'react-native';
import { 
  Shield, 
  AlertTriangle, 
  Eye, 
  Lock, 
  Smartphone, 
  MapPin, 
  Clock, 
  CheckCircle, 
  XCircle,
  Activity,
  Bell,
  Key,
  Globe,
  Zap,
  TrendingUp,
  Users
} from 'lucide-react-native';

export default function FraudDetectionScreen() {
  const [realTimeMonitoring, setRealTimeMonitoring] = useState(true);
  const [locationBasedAlerts, setLocationBasedAlerts] = useState(true);
  const [biometricAuth, setBiometricAuth] = useState(true);
  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [velocityChecks, setVelocityChecks] = useState(true);
  const [merchantBlocking, setMerchantBlocking] = useState(false);

  const handleSecurityAction = (action: string) => {
    Alert.alert(
      'Security Action',
      `${action} accessed via Wells Fargo Security Gateway API`,
      [
        { text: 'Continue', onPress: () => {} },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleReportFraud = () => {
    Alert.alert(
      'Report Fraud',
      'This will immediately lock affected accounts and start an investigation.',
      [
        { 
          text: 'Report Fraud', 
          style: 'destructive',
          onPress: () => Alert.alert('Fraud Reported', 'Your accounts have been secured and our fraud team has been notified.')
        },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Fraud Detection & Security</Text>
          <Text style={styles.subtitle}>Advanced security monitoring and fraud protection</Text>
        </View>

        {/* Security Status Dashboard */}
        <View style={styles.securityDashboard}>
          <View style={styles.securityHeader}>
            <Shield color="#10B981" size={24} />
            <Text style={styles.securityTitle}>Security Status: Protected</Text>
          </View>
          
          <View style={styles.securityStats}>
            <View style={styles.securityStat}>
              <Text style={styles.securityStatValue}>24/7</Text>
              <Text style={styles.securityStatLabel}>Real-time Monitoring</Text>
            </View>
            <View style={styles.securityStat}>
              <Text style={styles.securityStatValue}>99.9%</Text>
              <Text style={styles.securityStatLabel}>Fraud Detection Rate</Text>
            </View>
            <View style={styles.securityStat}>
              <Text style={styles.securityStatValue}>0</Text>
              <Text style={styles.securityStatLabel}>Active Threats</Text>
            </View>
          </View>

          <View style={styles.threatLevel}>
            <View style={styles.threatIndicator}>
              <CheckCircle color="#10B981" size={16} />
              <Text style={styles.threatText}>Threat Level: LOW</Text>
            </View>
            <Text style={styles.threatDesc}>All accounts are secure and protected</Text>
          </View>
        </View>

        {/* Security Controls */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security Controls</Text>
          
          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <Activity color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Real-time Fraud Monitoring</Text>
                <Text style={styles.controlSubtitle}>AI-powered transaction analysis</Text>
              </View>
            </View>
            <Switch
              value={realTimeMonitoring}
              onValueChange={setRealTimeMonitoring}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={realTimeMonitoring ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <MapPin color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Location-based Security</Text>
                <Text style={styles.controlSubtitle}>Alerts for unusual locations</Text>
              </View>
            </View>
            <Switch
              value={locationBasedAlerts}
              onValueChange={setLocationBasedAlerts}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={locationBasedAlerts ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <Key color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Biometric Authentication</Text>
                <Text style={styles.controlSubtitle}>Face ID / Touch ID login</Text>
              </View>
            </View>
            <Switch
              value={biometricAuth}
              onValueChange={setBiometricAuth}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={biometricAuth ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <Bell color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Transaction Alerts</Text>
                <Text style={styles.controlSubtitle}>Instant notifications for all transactions</Text>
              </View>
            </View>
            <Switch
              value={transactionAlerts}
              onValueChange={setTransactionAlerts}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={transactionAlerts ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <Zap color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Velocity Checks</Text>
                <Text style={styles.controlSubtitle}>Monitor rapid transaction patterns</Text>
              </View>
            </View>
            <Switch
              value={velocityChecks}
              onValueChange={setVelocityChecks}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={velocityChecks ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <XCircle color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Merchant Category Blocking</Text>
                <Text style={styles.controlSubtitle}>Block specific merchant types</Text>
              </View>
            </View>
            <Switch
              value={merchantBlocking}
              onValueChange={setMerchantBlocking}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={merchantBlocking ? '#D4002A' : '#9CA3AF'}
            />
          </View>
        </View>

        {/* Recent Security Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Security Activity</Text>
          
          <View style={styles.activityItem}>
            <CheckCircle color="#10B981" size={16} />
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>Login from new device blocked</Text>
              <Text style={styles.activitySubtitle}>Suspicious login attempt prevented • San Francisco, CA</Text>
            </View>
            <Text style={styles.activityTime}>2 hours ago</Text>
          </View>

          <View style={styles.activityItem}>
            <CheckCircle color="#10B981" size={16} />
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>Transaction verified</Text>
              <Text style={styles.activitySubtitle}>$250.00 at Target • Location matched expected pattern</Text>
            </View>
            <Text style={styles.activityTime}>5 hours ago</Text>
          </View>

          <View style={styles.activityItem}>
            <AlertTriangle color="#F59E0B" size={16} />
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>Unusual spending pattern detected</Text>
              <Text style={styles.activitySubtitle}>3 transactions in 10 minutes • Additional verification required</Text>
            </View>
            <Text style={styles.activityTime}>1 day ago</Text>
          </View>

          <View style={styles.activityItem}>
            <CheckCircle color="#10B981" size={16} />
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>Biometric authentication updated</Text>
              <Text style={styles.activitySubtitle}>Face ID successfully enrolled</Text>
            </View>
            <Text style={styles.activityTime}>3 days ago</Text>
          </View>
        </View>

        {/* Wells Fargo Security Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Wells Fargo Security Gateway</Text>
          
          <TouchableOpacity 
            style={styles.securityService}
            onPress={() => handleSecurityAction('AI Fraud Detection')}
          >
            <TrendingUp color="#D4002A" size={20} />
            <View style={styles.securityServiceInfo}>
              <Text style={styles.securityServiceTitle}>AI Fraud Detection</Text>
              <Text style={styles.securityServiceSubtitle}>Machine learning fraud prevention</Text>
              <Text style={styles.securityServiceStatus}>✓ Active • 99.9% accuracy</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.securityService}
            onPress={() => handleSecurityAction('Behavioral Analytics')}
          >
            <Users color="#D4002A" size={20} />
            <View style={styles.securityServiceInfo}>
              <Text style={styles.securityServiceTitle}>Behavioral Analytics</Text>
              <Text style={styles.securityServiceSubtitle}>Pattern recognition and anomaly detection</Text>
              <Text style={styles.securityServiceStatus}>✓ Monitoring 24/7</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.securityService}
            onPress={() => handleSecurityAction('Risk Scoring')}
          >
            <Activity color="#D4002A" size={20} />
            <View style={styles.securityServiceInfo}>
              <Text style={styles.securityServiceTitle}>Real-time Risk Scoring</Text>
              <Text style={styles.securityServiceSubtitle}>Dynamic risk assessment for every transaction</Text>
              <Text style={styles.securityServiceStatus}>✓ Low risk profile</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.securityService}
            onPress={() => handleSecurityAction('Device Intelligence')}
          >
            <Smartphone color="#D4002A" size={20} />
            <View style={styles.securityServiceInfo}>
              <Text style={styles.securityServiceTitle}>Device Intelligence</Text>
              <Text style={styles.securityServiceSubtitle}>Device fingerprinting and trust scoring</Text>
              <Text style={styles.securityServiceStatus}>✓ 3 trusted devices</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.securityService}
            onPress={() => handleSecurityAction('Global Threat Intelligence')}
          >
            <Globe color="#D4002A" size={20} />
            <View style={styles.securityServiceInfo}>
              <Text style={styles.securityServiceTitle}>Global Threat Intelligence</Text>
              <Text style={styles.securityServiceSubtitle}>Network-wide fraud pattern sharing</Text>
              <Text style={styles.securityServiceStatus}>✓ Connected to threat network</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Emergency Actions */}
        <View style={styles.emergencySection}>
          <Text style={styles.sectionTitle}>Emergency Security Actions</Text>
          
          <TouchableOpacity 
            style={styles.emergencyButton}
            onPress={handleReportFraud}
          >
            <AlertTriangle color="#FFFFFF" size={20} />
            <Text style={styles.emergencyButtonText}>Report Fraud</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.emergencyButton, styles.lockButton]}
            onPress={() => Alert.alert('Accounts Locked', 'All accounts have been temporarily locked for security.')}
          >
            <Lock color="#FFFFFF" size={20} />
            <Text style={styles.emergencyButtonText}>Lock All Accounts</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.emergencyButton, styles.contactButton]}
            onPress={() => Alert.alert('Security Team', 'Connecting you to our 24/7 fraud prevention team...')}
          >
            <Bell color="#FFFFFF" size={20} />
            <Text style={styles.emergencyButtonText}>Contact Security Team</Text>
          </TouchableOpacity>
        </View>

        {/* Security Insights */}
        <View style={styles.insightsContainer}>
          <Text style={styles.sectionTitle}>Security Insights</Text>
          
          <View style={styles.insightCard}>
            <Shield color="#10B981" size={20} />
            <View style={styles.insightInfo}>
              <Text style={styles.insightTitle}>Security Score</Text>
              <Text style={styles.insightValue}>Excellent (95/100)</Text>
              <Text style={styles.insightDesc}>Your account security is well above average</Text>
            </View>
          </View>

          <View style={styles.insightCard}>
            <Eye color="#3B82F6" size={20} />
            <View style={styles.insightInfo}>
              <Text style={styles.insightTitle}>Monitoring Coverage</Text>
              <Text style={styles.insightValue}>Complete</Text>
              <Text style={styles.insightDesc}>All accounts and cards are being monitored</Text>
            </View>
          </View>

          <View style={styles.insightCard}>
            <Clock color="#F59E0B" size={20} />
            <View style={styles.insightInfo}>
              <Text style={styles.insightTitle}>Last Security Review</Text>
              <Text style={styles.insightValue}>7 days ago</Text>
              <Text style={styles.insightDesc}>Regular security audits keep you protected</Text>
            </View>
          </View>
        </View>

        {/* API Status */}
        <View style={styles.apiStatus}>
          <View style={styles.apiHeader}>
            <CheckCircle color="#10B981" size={16} />
            <Text style={styles.apiStatusText}>Minty Security Gateway: Active via Sift ML</Text>
          </View>
          <Text style={styles.apiStatusSubtext}>Advanced fraud detection • Real-time monitoring • AI-powered security • Global threat intelligence</Text>
          <View style={styles.apiFeatures}>
            <Text style={styles.apiFeature}>✓ Real-time fraud detection active</Text>
            <Text style={styles.apiFeature}>✓ Machine learning algorithms running</Text>
            <Text style={styles.apiFeature}>✓ Behavioral analysis enabled</Text>
            <Text style={styles.apiFeature}>✓ Global threat intelligence connected</Text>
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
  securityDashboard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderLeftWidth: 6,
    borderLeftColor: '#10B981',
  },
  securityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  securityTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 12,
  },
  securityStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  securityStat: {
    alignItems: 'center',
  },
  securityStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#10B981',
    marginBottom: 4,
  },
  securityStatLabel: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
  threatLevel: {
    alignItems: 'center',
  },
  threatIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  threatText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
    marginLeft: 8,
  },
  threatDesc: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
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
  controlItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  controlLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  controlInfo: {
    marginLeft: 16,
    flex: 1,
  },
  controlTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  controlSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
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
  securityService: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  securityServiceInfo: {
    marginLeft: 16,
    flex: 1,
  },
  securityServiceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  securityServiceSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  securityServiceStatus: {
    fontSize: 12,
    color: '#10B981',
    marginTop: 4,
    fontWeight: '500',
  },
  emergencySection: {
    backgroundColor: '#FEF2F2',
    marginTop: 8,
    padding: 16,
    borderTopWidth: 4,
    borderTopColor: '#EF4444',
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EF4444',
    paddingVertical: 16,
    borderRadius: 8,
    marginVertical: 8,
  },
  lockButton: {
    backgroundColor: '#F59E0B',
  },
  contactButton: {
    backgroundColor: '#3B82F6',
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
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