import React from 'react';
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
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';
import { User, Bell, Shield, CreditCard, CircleHelp as HelpCircle, LogOut, ChevronRight, MapPin, Phone, Lock, FileText } from 'lucide-react-native';

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [biometricEnabled, setBiometricEnabled] = React.useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Sign Off',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    showArrow = true,
    rightComponent 
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    showArrow?: boolean;
    rightComponent?: React.ReactNode;
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingLeft}>
        <View style={styles.iconContainer}>
          {icon}
        </View>
        <View>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <View style={styles.settingRight}>
        {rightComponent}
        {showArrow && !rightComponent && (
          <ChevronRight color="#9CA3AF" size={20} />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Account Center</Text>
          <Text style={styles.subtitle}>Manage your Wells Fargo account settings</Text>
        </View>

        {/* Profile Section */}
        <View style={styles.section}>
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>
                {user?.firstName} {user?.lastName}
              </Text>
              <Text style={styles.profileEmail}>{user?.email}</Text>
            </View>
          </View>
        </View>

        {/* Account Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Services</Text>
          <SettingItem
            icon={<CreditCard color="#D4002A" size={20} />}
            title="Manage Debit & Credit Cards"
            subtitle="Card controls, limits, and alerts"
            onPress={() => Alert.alert('Card Management', 'Manage your Wells Fargo cards')}
          />
          <SettingItem
            icon={<FileText color="#D4002A" size={20} />}
            title="Statements & Documents"
            subtitle="View and download statements"
            onPress={() => Alert.alert('Statements', 'Access your account statements')}
          />
          <SettingItem
            icon={<MapPin color="#D4002A" size={20} />}
            title="ATM & Branch Locator"
            subtitle="Find nearby Wells Fargo locations"
            onPress={() => Alert.alert('Locations', 'Find ATMs and branches near you')}
          />
          <SettingItem
            icon={<Phone color="#D4002A" size={20} />}
            title="Customer Service"
            subtitle="1-800-869-3557 (24/7 support)"
            onPress={() => Alert.alert('Customer Service', 'Call us at 1-800-869-3557')}
          />
        </View>

        {/* Security & Privacy */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security & Privacy</Text>
          <SettingItem
            icon={<Shield color="#D4002A" size={20} />}
            title="Touch ID & Face ID"
            subtitle="Use biometrics for secure sign on"
            showArrow={false}
            rightComponent={
              <Switch
                value={biometricEnabled}
                onValueChange={setBiometricEnabled}
                trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
                thumbColor={biometricEnabled ? '#D4002A' : '#9CA3AF'}
              />
            }
          />
          <SettingItem
            icon={<Bell color="#D4002A" size={20} />}
            title="Account Alerts"
            subtitle="Email and text notifications"
            showArrow={false}
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#F3F4F6', true: '#FFCCCB' }}
                thumbColor={notificationsEnabled ? '#D4002A' : '#9CA3AF'}
              />
            }
          />
          <SettingItem
            icon={<Lock color="#D4002A" size={20} />}
            title="Account Security"
            subtitle="Two-factor authentication"
            onPress={() => Alert.alert('Security', 'Manage your account security settings')}
          />
        </View>

        {/* Help & Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help & Support</Text>
          <SettingItem
            icon={<HelpCircle color="#D4002A" size={20} />}
            title="Contact Us"
            subtitle="Chat, call, or visit a branch"
            onPress={() => Alert.alert('Contact', 'Phone: 1-800-869-3557\nChat: Available 24/7\nBranches: Use our locator')}
          />
          <SettingItem
            icon={<FileText color="#D4002A" size={20} />}
            title="Help Center"
            subtitle="FAQs and account help"
            onPress={() => Alert.alert('Help Center', 'Visit wellsfargo.com/help for assistance')}
          />
        </View>

        {/* Sign Out */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.signOutButton} onPress={handleLogout}>
            <LogOut color="#D4002A" size={20} />
            <Text style={styles.signOutText}>Sign Off</Text>
          </TouchableOpacity>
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
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#D4002A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 16,
    color: '#666666',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginHorizontal: 24,
    marginVertical: 16,
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FED7D7',
  },
  signOutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4002A',
    marginLeft: 8,
  },
});