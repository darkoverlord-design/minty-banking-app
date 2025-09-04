import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ScrollView,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { MapPin, Lock } from 'lucide-react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('femi.adeleke@gmail.com');
  const [password, setPassword] = useState('3364Billion$');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    console.log('Attempting login with:', { email, password });
    setLoading(true);
    try {
      const success = await login(email, password);
      console.log('Login result:', success);
      if (success) {
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', 'Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Login failed. Please try again.');
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    try {
      const success = await loginWithGoogle();
      if (success) {
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', 'Google login failed. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Google login failed. Please try again.');
    }
    setGoogleLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <View style={styles.backgroundContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <MapPin color="#FFFFFF" size={24} />
              </View>
              <Text style={styles.logo}>MINTY</Text>
              <Text style={styles.greeting}>Good evening</Text>
            </View>

            {/* Main Form Card */}
            <View style={styles.formCard}>
              {/* Username Field */}
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Username"
                  placeholderTextColor="#999999"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                />
              </View>

              {/* Password Field */}
              <View style={styles.inputContainer}>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Password"
                    placeholderTextColor="#999999"
                    secureTextEntry
                    autoComplete="password"
                  />
                  <TouchableOpacity style={styles.showButton}>
                    <Text style={styles.showButtonText}>Show</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Checkboxes Row */}
              <View style={styles.checkboxRow}>
                <TouchableOpacity style={styles.checkboxItem}>
                  <View style={styles.checkbox} />
                  <Text style={styles.checkboxLabel}>Save username</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.checkboxItem}>
                  <View style={styles.checkbox} />
                  <Text style={styles.checkboxLabel}>Set up Face ID®</Text>
                </TouchableOpacity>
              </View>

              {/* Buttons */}
              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.enrollButton} disabled>
                  <Text style={styles.enrollButtonText}>Enroll</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.signOnButton}
                  onPress={handleLogin}
                  disabled={loading}
                >
                  <Text style={styles.signOnButtonText}>
                    {loading ? 'Signing On...' : 'Sign On'}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Google Login */}
              <TouchableOpacity
                style={styles.googleButton}
                onPress={handleGoogleLogin}
                disabled={googleLoading}
              >
                <Text style={styles.googleIcon}>G</Text>
                <Text style={styles.googleButtonText}>
                  {googleLoading ? 'Signing in...' : 'Continue with Google'}
                </Text>
              </TouchableOpacity>

              {/* Additional Options */}
              <TouchableOpacity style={styles.linkRow}>
                <Text style={styles.linkArrow}>→</Text>
                <Text style={styles.linkText}>Sign on with a passkey</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.linkRow}>
                <Text style={styles.linkArrow}>→</Text>
                <Text style={styles.linkText}>Forgot username or password?</Text>
              </TouchableOpacity>
            </View>

            {/* Bottom Cards */}
            <View style={styles.bottomCards}>
              <View style={styles.productCard}>
                <View style={styles.cardIconContainer}>
                  <View style={styles.cardIcon}>
                    <Text style={styles.cardIconText}>▲</Text>
                  </View>
                </View>
                <Text style={styles.cardTitle}>Explore our products</Text>
                <Text style={styles.cardSubtitle}>Find your fit</Text>
              </View>
              
              <View style={styles.productCard}>
                <View style={styles.cardIconContainer}>
                  <View style={styles.cardIcon}>
                    <Text style={styles.cardIconText}>💰</Text>
                  </View>
                </View>
                <Text style={styles.cardTitle}>Earn $200 cash rewards</Text>
                <Text style={styles.cardSubtitle}>Learn more</Text>
              </View>
            </View>

            {/* Signup Link */}
            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Don't have an account? </Text>
              <Link href="/(auth)/signup" style={styles.signupLink}>
                <Text style={styles.signupLinkText}>Sign Up</Text>
              </Link>
            </View>

            {/* Demo Info */}
            <View style={styles.footer}>
              <Text style={styles.demoText}>Demo credentials:</Text>
              <Text style={styles.demoCredentials}>femi.adeleke@gmail.com / 3364Billion$</Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundContainer: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    position: 'relative',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 50,
  },
  header: {
    alignItems: 'flex-start',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    position: 'relative',
  },
  logoContainer: {
    position: 'absolute',
    top: 20,
    right: 24,
  },
  logo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '300',
    color: '#FFFFFF',
    textAlign: 'left',
    alignSelf: 'flex-start',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 32,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputContainer: {
    marginBottom: 25,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    paddingVertical: 12,
    fontSize: 16,
    color: '#000000',
    fontWeight: '400',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#000000',
    fontWeight: '400',
  },
  showButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  showButtonText: {
    color: '#00875B',
    fontSize: 14,
    fontWeight: '500',
  },
  checkboxRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
    paddingHorizontal: 4,
  },
  checkboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: '#999999',
    borderRadius: 2,
    marginRight: 8,
    backgroundColor: '#FFFFFF',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#000000',
    flex: 1,
    fontWeight: '400',
  },
  buttonRow: {
    flexDirection: 'row',
    marginVertical: 20,
    gap: 12,
  },
  enrollButton: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: 'center',
  },
  enrollButtonText: {
    color: '#999999',
    fontSize: 16,
    fontWeight: '500',
  },
  signOnButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#00875B',
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#00875B',
  },
  signOnButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#00875B',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  googleIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00875B',
    marginRight: 12,
    width: 20,
    textAlign: 'center',
  },
  googleButtonText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  linkArrow: {
    color: '#00875B',
    fontSize: 14,
    marginRight: 8,
  },
  linkText: {
    color: '#00875B',
    fontSize: 14,
    fontWeight: '400',
  },
  bottomCards: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 16,
    gap: 12,
  },
  productCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardIconContainer: {
    marginBottom: 15,
  },
  cardIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#00875B',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconText: {
    fontSize: 20,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  signupText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  signupLink: {
    marginLeft: 4,
  },
  signupLinkText: {
    color: '#00875B',
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  demoText: {
    color: '#CCCCCC',
    fontSize: 12,
    marginBottom: 4,
  },
  demoCredentials: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
});