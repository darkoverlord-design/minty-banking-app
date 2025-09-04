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
import { CreditCard, Shield, MapPin, DollarSign, Eye, Lock, Smartphone, TrendingUp, Bell, Settings, AlertTriangle, CheckCircle } from 'lucide-react-native';

export default function CardServicesScreen() {
  const [cardLocked, setCardLocked] = useState(false);
  const [contactlessEnabled, setContactlessEnabled] = useState(true);
  const [internationalEnabled, setInternationalEnabled] = useState(false);
  const [atmEnabled, setAtmEnabled] = useState(true);
  const [fraudProtection, setFraudProtection] = useState(true);
  const [realTimeAlerts, setRealTimeAlerts] = useState(true);
  const [dailyLimit, setDailyLimit] = useState('1000');
  const [monthlyLimit, setMonthlyLimit] = useState('5000');
  const [merchantBlocking, setMerchantBlocking] = useState(false);
  const [biometricAuth, setBiometricAuth] = useState(true);

  const handleCardAction = (action: string) => {
    Alert.alert('Card Service', `${action} feature accessed via Wells Fargo API`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Card Services</Text>
          <Text style={styles.subtitle}>Manage your Wells Fargo cards</Text>
        </View>

        {/* Enhanced Card Display with Real-time Status */}
        <View style={styles.cardContainer}>
          <View style={styles.creditCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Wells Fargo Platinum Visa</Text>
              <Text style={styles.cardNumber}>•••• •••• •••• 3721</Text>
              <View style={styles.cardStatus}>
                {cardLocked ? (
                  <View style={styles.statusIndicator}>
                    <Lock color="#EF4444" size={12} />
                    <Text style={[styles.statusText, { color: '#EF4444' }]}>LOCKED</Text>
                  </View>
                ) : (
                  <View style={styles.statusIndicator}>
                    <CheckCircle color="#10B981" size={12} />
                    <Text style={[styles.statusText, { color: '#10B981' }]}>ACTIVE</Text>
                  </View>
                )}
              </View>
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.cardName}>SARAH JOHNSON</Text>
              <Text style={styles.cardExpiry}>12/27</Text>
            </View>
            <View style={styles.cardChip}>
              <View style={styles.chip} />
            </View>
          </View>
          
          {/* Card Analytics */}
          <View style={styles.cardAnalytics}>
            <Text style={styles.analyticsTitle}>This Month's Activity</Text>
            <View style={styles.analyticsRow}>
              <View style={styles.analyticsItem}>
                <Text style={styles.analyticsValue}>$2,847.63</Text>
                <Text style={styles.analyticsLabel}>Total Spent</Text>
              </View>
              <View style={styles.analyticsItem}>
                <Text style={styles.analyticsValue}>47</Text>
                <Text style={styles.analyticsLabel}>Transactions</Text>
              </View>
              <View style={styles.analyticsItem}>
                <Text style={styles.analyticsValue}>$2,152.37</Text>
                <Text style={styles.analyticsLabel}>Available Credit</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Enhanced Card Controls */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Card Controls</Text>
            <View style={styles.gatewayStatus}>
              <CheckCircle color="#10B981" size={16} />
              <Text style={styles.gatewayText}>Gateway Connected</Text>
            </View>
          </View>
          
          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <Lock color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Lock Card</Text>
                <Text style={styles.controlSubtitle}>Instantly disable all transactions</Text>
              </View>
            </View>
            <Switch
              value={cardLocked}
              onValueChange={(value) => {
                setCardLocked(value);
                Alert.alert(
                  value ? 'Card Locked' : 'Card Unlocked',
                  value ? 'Your card has been temporarily disabled.' : 'Your card is now active for transactions.'
                );
              }}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={cardLocked ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <Shield color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Enhanced Fraud Protection</Text>
                <Text style={styles.controlSubtitle}>AI-powered transaction monitoring</Text>
              </View>
            </View>
            <Switch
              value={fraudProtection}
              onValueChange={setFraudProtection}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={fraudProtection ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <Smartphone color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Contactless Payments</Text>
                <Text style={styles.controlSubtitle}>Tap to pay with your card</Text>
              </View>
            </View>
            <Switch
              value={contactlessEnabled}
              onValueChange={setContactlessEnabled}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={contactlessEnabled ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <MapPin color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>International Transactions</Text>
                <Text style={styles.controlSubtitle}>Allow purchases abroad</Text>
              </View>
            </View>
            <Switch
              value={internationalEnabled}
              onValueChange={setInternationalEnabled}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={internationalEnabled ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <DollarSign color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>ATM Withdrawals</Text>
                <Text style={styles.controlSubtitle}>Cash access at ATMs</Text>
              </View>
            </View>
            <Switch
              value={atmEnabled}
              onValueChange={setAtmEnabled}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={atmEnabled ? '#D4002A' : '#9CA3AF'}
            />
          </View>

          <View style={styles.controlItem}>
            <View style={styles.controlLeft}>
              <Bell color="#D4002A" size={20} />
              <View style={styles.controlInfo}>
                <Text style={styles.controlTitle}>Real-time Alerts</Text>
                <Text style={styles.controlSubtitle}>Instant transaction notifications</Text>
              </View>
            </View>
            <Switch
              value={realTimeAlerts}
              onValueChange={setRealTimeAlerts}
              trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
              thumbColor={realTimeAlerts ? '#D4002A' : '#9CA3AF'}
            />
          </View>
        </View>

        {/* Spending Limits & Controls */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Spending Limits</Text>
          
          <View style={styles.limitContainer}>
            <Text style={styles.limitLabel}>Daily Purchase Limit</Text>
            <View style={styles.limitInputContainer}>
              <Text style={styles.dollarSign}>$</Text>
              <TextInput
                style={styles.limitInput}
                value={dailyLimit}
                onChangeText={setDailyLimit}
                keyboardType="numeric"
                placeholder="1000"
              />
            </View>
            <Text style={styles.limitSubtext}>Current: $847.63 used today</Text>
          </View>
          
          <View style={styles.limitContainer}>
            <Text style={styles.limitLabel}>Monthly Purchase Limit</Text>
            <View style={styles.limitInputContainer}>
              <Text style={styles.dollarSign}>$</Text>
              <TextInput
                style={styles.limitInput}
                value={monthlyLimit}
                onChangeText={setMonthlyLimit}
                keyboardType="numeric"
                placeholder="5000"
              />
            </View>
            <Text style={styles.limitSubtext}>Current: $2,847.63 used this month</Text>
          </View>
        </View>

        {/* Enhanced Card Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Minty Gateway Services (Stripe)</Text>
          
          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => Alert.alert('Spending Analytics', 'View detailed spending insights powered by Wells Fargo Analytics API')}
          >
            <TrendingUp color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Spending Analytics</Text>
              <Text style={styles.serviceSubtitle}>AI-powered spending insights and trends</Text>
            </View>
            <Text style={styles.serviceArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => Alert.alert('Merchant Controls', 'Block specific merchant categories via Gateway API')}
          >
            <Settings color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Merchant Category Blocking</Text>
              <Text style={styles.serviceSubtitle}>Block gambling, adult content, etc.</Text>
            </View>
            <Text style={styles.serviceArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => handleCardAction('Set Spending Limits')}
          >
            <Shield color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Advanced Security Settings</Text>
              <Text style={styles.serviceSubtitle}>Biometric auth, location-based controls</Text>
            </View>
            <Text style={styles.serviceArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => handleCardAction('Transaction Alerts')}
          >
            <Eye color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Real-time Fraud Monitoring</Text>
              <Text style={styles.serviceSubtitle}>24/7 transaction monitoring & alerts</Text>
            </View>
            <Text style={styles.serviceArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => handleCardAction('Replace Card')}
          >
            <CreditCard color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Instant Card Replacement</Text>
              <Text style={styles.serviceSubtitle}>Digital card available immediately</Text>
            </View>
            <Text style={styles.serviceArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.serviceItem}
            onPress={() => Alert.alert('Dispute Transaction', 'File dispute via Wells Fargo Gateway Dispute API')}
          >
            <AlertTriangle color="#D4002A" size={20} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Dispute Transaction</Text>
              <Text style={styles.serviceSubtitle}>AI-assisted dispute filing</Text>
            </View>
            <Text style={styles.serviceArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Enhanced API Status */}
        <View style={styles.apiStatus}>
          <View style={styles.apiHeader}>
            <CheckCircle color="#10B981" size={16} />
            <Text style={styles.apiStatusText}>Minty Card API: Connected via Stripe</Text>
          </View>
          <Text style={styles.apiStatusSubtext}>Real-time card management • Enhanced fraud protection • Instant controls</Text>
          <View style={styles.apiFeatures}>
            <Text style={styles.apiFeature}>✓ Real-time transaction processing</Text>
            <Text style={styles.apiFeature}>✓ AI fraud detection active</Text>
            <Text style={styles.apiFeature}>✓ Instant card controls enabled</Text>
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
  cardContainer: {
    padding: 24,
  },
  creditCard: {
    backgroundColor: '#D4002A',
    borderRadius: 12,
    padding: 24,
    height: 200,
    justifyContent: 'space-between',
  },
  cardHeader: {
    marginBottom: 20,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardNumber: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  cardExpiry: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 18,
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
  serviceArrow: {
    fontSize: 18,
    color: '#999999',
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
  cardStatus: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  cardChip: {
    position: 'absolute',
    bottom: 60,
    left: 24,
  },
  chip: {
    width: 32,
    height: 24,
    backgroundColor: '#FFD700',
    borderRadius: 4,
  },
  cardAnalytics: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  analyticsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  analyticsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  analyticsItem: {
    alignItems: 'center',
  },
  analyticsValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4002A',
    marginBottom: 4,
  },
  analyticsLabel: {
    fontSize: 12,
    color: '#666666',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  gatewayStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gatewayText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    marginLeft: 4,
  },
  limitContainer: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  limitLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 8,
  },
  limitInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dollarSign: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666666',
    marginRight: 8,
  },
  limitInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  limitSubtext: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
  },
});