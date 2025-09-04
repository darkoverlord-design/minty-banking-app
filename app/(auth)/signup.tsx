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
  ScrollView,
  StatusBar,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { MapPin, Eye, EyeOff } from 'lucide-react-native';

export default function SignupScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [saveUsername, setSaveUsername] = useState(false);
  const [faceIdEnabled, setFaceIdEnabled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { signup, loginWithGoogle } = useAuth();
  const router = useRouter();

  const handleSignup = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const firstName = username.split('@')[0] || 'User';
      const lastName = 'Demo';
      const success = await signup(firstName, lastName, username, password);
      if (success) {
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', 'Signup failed. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Signup failed. Please try again.');
    }
    setLoading(false);
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    try {
      const success = await loginWithGoogle();
      if (success) {
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', 'Google signup failed. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Google signup failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a20" />
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2013&q=80'
        }}
        style={styles.backgroundImage}
        resizeMode="cover"
        defaultSource={{ uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==' }}
      >
        {/* Nigerian Flag Inspired Gradient Overlay */}
        <LinearGradient
          colors={['rgba(0, 135, 81, 0.3)', 'rgba(255, 255, 255, 0.2)', 'rgba(0, 104, 55, 0.4)', 'rgba(255, 255, 255, 0.1)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientOverlay}
        >
          {/* Nigerian flag inspired overlay stars */}
          <View style={styles.starsContainer}>
            {[...Array(30)].map((_, index) => (
              <View
                key={`star-${index}`}
                style={[
                  styles.cssstar,
                  {
                    left: `${Math.random() * 90 + 5}%`,
                    top: `${Math.random() * 50 + 5}%`,
                    opacity: 0.6 + Math.random() * 0.4,
                    backgroundColor: index % 2 === 0 ? '#00875B' : '#FFFFFF', // Nigerian green and white
                  },
                ]}
              />
            ))}
          </View>
          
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
                    value={username}
                    onChangeText={setUsername}
                    placeholder="Username"
                    placeholderTextColor="#999999"
                    autoCapitalize="none"
                    autoComplete="username"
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
                      secureTextEntry={!showPassword}
                      autoComplete="new-password"
                    />
                    <TouchableOpacity 
                      style={styles.showButton}
                      onPress={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff color="#00875B" size={20} />
                      ) : (
                        <Eye color="#00875B" size={20} />
                      )}
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Checkboxes Row */}
                <View style={styles.checkboxRow}>
                  <TouchableOpacity 
                    style={styles.checkboxItem}
                    onPress={() => setSaveUsername(!saveUsername)}
                  >
                    <View style={[styles.checkbox, saveUsername && styles.checkboxChecked]}>
                      {saveUsername && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                    <Text style={styles.checkboxLabel}>Save username</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.checkboxItem}
                    onPress={() => setFaceIdEnabled(!faceIdEnabled)}
                  >
                    <View style={[styles.checkbox, faceIdEnabled && styles.checkboxChecked]}>
                      {faceIdEnabled && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                    <Text style={styles.checkboxLabel}>Set up Face ID®</Text>
                  </TouchableOpacity>
                </View>

                {/* Buttons */}
                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={styles.enrollButton}
                    onPress={handleSignup}
                    disabled={loading}
                  >
                    <Text style={styles.enrollButtonText}>
                      {loading ? 'Creating...' : 'Enroll'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.signOnButton} disabled>
                    <Text style={styles.signOnButtonText}>Sign On</Text>
                  </TouchableOpacity>
                </View>

                {/* Google Signup Option */}
                <TouchableOpacity
                  style={styles.googleButton}
                  onPress={handleGoogleSignup}
                  disabled={loading}
                >
                  <Text style={styles.googleIcon}>G</Text>
                  <Text style={styles.googleButtonText}>
                    {loading ? 'Creating account...' : 'Continue with Google'}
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
                      <Text style={styles.cardIconText}>🏦</Text>
                    </View>
                  </View>
                  <Text style={styles.cardTitle}>Mobile Banking</Text>
                  <Text style={styles.cardSubtitle}>Bank anywhere, anytime</Text>
                </View>
                
                <View style={styles.productCard}>
                  <View style={styles.cardIconContainer}>
                    <View style={styles.cardIcon}>
                      <Text style={styles.cardIconText}>💳</Text>
                    </View>
                  </View>
                  <Text style={styles.cardTitle}>Earn $200 cash rewards</Text>
                  <Text style={styles.cardSubtitle}>Learn more</Text>
                </View>
              </View>

              {/* Login Link */}
              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Already have an account? </Text>
                <Link href="/(auth)/login" style={styles.loginLink}>
                  <Text style={styles.loginLinkText}>Sign In</Text>
                </Link>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </LinearGradient>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0a0a20' 
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    flex: 1,
  },
  starsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  cssstar: {
    position: 'absolute',
    width: 3,
    height: 3,
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
    elevation: 10,
  },
  keyboardView: { 
    flex: 1, 
    zIndex: 10 
  },
  scrollContent: { flexGrow: 1, paddingBottom: 50 },
  header: { 
    alignItems: 'flex-start', 
    paddingTop: 60, 
    paddingBottom: 30, 
    paddingHorizontal: 24, 
    position: 'relative' 
  },
  logoContainer: { 
    position: 'absolute', 
    top: 20, 
    right: 24 
  },
  logo: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: '#FFFFFF', 
    letterSpacing: 1.5, 
    marginBottom: 10,
    textShadowColor: '#000000',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6
  },
  greeting: { 
    fontSize: 28, 
    fontWeight: '300', 
    color: '#FFFFFF',
    textShadowColor: '#000000',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6
  },
  formCard: { 
    backgroundColor: 'rgba(255, 255, 255, 0.92)', 
    marginHorizontal: 20, 
    borderRadius: 24, 
    paddingHorizontal: 28, 
    paddingVertical: 36, 
    marginBottom: 24, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 15 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 20, 
    elevation: 15, 
    borderWidth: 1, 
    borderColor: 'rgba(255, 255, 255, 0.4)' 
  },
  inputContainer: { marginBottom: 20 },
  input: { borderBottomWidth: 1, borderBottomColor: '#E0E0E0', paddingVertical: 12, fontSize: 16, color: '#000000' },
  passwordContainer: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  passwordInput: { flex: 1, paddingVertical: 12, fontSize: 16, color: '#000000' },
  showButton: { paddingVertical: 10, paddingHorizontal: 15 },
  checkboxRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20, paddingHorizontal: 4 },
  checkboxItem: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  checkbox: { width: 18, height: 18, borderWidth: 1.5, borderColor: '#999999', borderRadius: 3, marginRight: 8, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  checkboxChecked: { borderColor: '#00875B', backgroundColor: '#00875B' },
  checkmark: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  checkboxLabel: { fontSize: 14, color: '#000000', flex: 1 },
  buttonRow: { flexDirection: 'row', marginVertical: 20, gap: 12 },
  enrollButton: { flex: 1, borderWidth: 2, borderColor: '#00875B', borderRadius: 24, paddingVertical: 12, alignItems: 'center', backgroundColor: '#00875B' },
  enrollButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  signOnButton: { flex: 1, backgroundColor: '#F5F5F5', borderRadius: 24, paddingVertical: 12, alignItems: 'center' },
  signOnButtonText: { color: '#999999', fontSize: 16, fontWeight: '500' },
  googleButton: { backgroundColor: '#FFFFFF', borderWidth: 2, borderColor: '#00875B', borderRadius: 24, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 16 },
  googleIcon: { fontSize: 18, fontWeight: 'bold', color: '#00875B', marginRight: 12 },
  googleButtonText: { color: '#374151', fontSize: 14, fontWeight: '500' },
  linkRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  linkArrow: { color: '#00875B', fontSize: 14, marginRight: 8 },
  linkText: { color: '#00875B', fontSize: 14 },
  bottomCards: { flexDirection: 'row', marginHorizontal: 20, marginTop: 16, gap: 12 },
  productCard: { 
    flex: 1, 
    backgroundColor: 'rgba(255, 255, 255, 0.90)', 
    borderRadius: 24, 
    padding: 24, 
    alignItems: 'center', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 12 }, 
    shadowOpacity: 0.25, 
    shadowRadius: 16, 
    elevation: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)'
  },
  cardIconContainer: { marginBottom: 12 },
  cardIcon: { width: 52, height: 52, backgroundColor: '#00875B', borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  cardIconText: { fontSize: 20 },
  cardTitle: { fontSize: 13, fontWeight: '600', color: '#000000', textAlign: 'center', marginBottom: 4 },
  cardSubtitle: { fontSize: 11, color: '#666666', textAlign: 'center' },
  loginContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24, marginBottom: 16 },
  loginText: { color: '#FFFFFF', fontSize: 16, textShadowColor: '#000000', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 4 },
  loginLink: { marginLeft: 4 },
  loginLinkText: { color: '#00875B', fontSize: 16, fontWeight: '600', textShadowColor: '#000000', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 4 },
});