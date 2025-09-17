import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  Switch,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Settings, User, Bell, Shield, Moon, Smartphone, Download, Upload, CircleHelp as HelpCircle, LogOut, ChevronRight, Lock, Eye, Database } from 'lucide-react-native';

interface SettingsSection {
  id: string;
  title: string;
  items: SettingsItem[];
}

interface SettingsItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: any;
  type: 'toggle' | 'link' | 'action';
  value?: boolean;
  color?: string;
  onPress?: () => void;
}

export default function SettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(true);
  const [privacyMode, setPrivacyMode] = useState(true);
  const [offlineMode, setOfflineMode] = useState(true);

  const handleBackup = () => {
    Alert.alert(
      'Backup Data',
      'Your data will be encrypted and backed up securely. This may take a few moments.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Backup', onPress: () => console.log('Starting backup...') }
      ]
    );
  };

  const handleRestore = () => {
    Alert.alert(
      'Restore Data',
      'This will restore your data from the latest encrypted backup. Any local changes will be overwritten.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Restore', style: 'destructive', onPress: () => console.log('Starting restore...') }
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out? Your data will remain stored locally.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => console.log('Signing out...') }
      ]
    );
  };

  const settingsSections: SettingsSection[] = [
    {
      id: 'account',
      title: 'Account',
      items: [
        {
          id: 'profile',
          title: 'Profile Settings',
          subtitle: 'Update your personal information',
          icon: User,
          type: 'link',
        },
      ]
    },
    {
      id: 'privacy',
      title: 'Privacy & Security',
      items: [
        {
          id: 'privacy-mode',
          title: 'Privacy Mode',
          subtitle: 'All analysis stays on your device',
          icon: Shield,
          type: 'toggle',
          value: privacyMode,
          onPress: () => setPrivacyMode(!privacyMode),
        },
        {
          id: 'offline-mode',
          title: 'Offline First',
          subtitle: 'Prioritize local processing',
          icon: Smartphone,
          type: 'toggle',
          value: offlineMode,
          onPress: () => setOfflineMode(!offlineMode),
        },
        {
          id: 'data-encryption',
          title: 'Data Encryption',
          subtitle: 'End-to-end encrypted storage',
          icon: Lock,
          type: 'link',
        },
      ]
    },
    {
      id: 'preferences',
      title: 'Preferences',
      items: [
        {
          id: 'notifications',
          title: 'Push Notifications',
          subtitle: 'Daily reminders and check-ins',
          icon: Bell,
          type: 'toggle',
          value: notificationsEnabled,
          onPress: () => setNotificationsEnabled(!notificationsEnabled),
        },
        {
          id: 'dark-mode',
          title: 'Dark Mode',
          subtitle: 'Easier on the eyes',
          icon: Moon,
          type: 'toggle',
          value: darkModeEnabled,
          onPress: () => setDarkModeEnabled(!darkModeEnabled),
        },
      ]
    },
    {
      id: 'data',
      title: 'Data Management',
      items: [
        {
          id: 'backup',
          title: 'Backup Data',
          subtitle: 'Encrypted cloud backup',
          icon: Upload,
          type: 'action',
          onPress: handleBackup,
        },
        {
          id: 'restore',
          title: 'Restore Data',
          subtitle: 'Restore from backup',
          icon: Download,
          type: 'action',
          onPress: handleRestore,
        },
        {
          id: 'data-usage',
          title: 'Data Usage',
          subtitle: 'View your privacy report',
          icon: Database,
          type: 'link',
        },
      ]
    },
    {
      id: 'support',
      title: 'Support',
      items: [
        {
          id: 'help',
          title: 'Help & Support',
          subtitle: 'FAQ and contact information',
          icon: HelpCircle,
          type: 'link',
        },
        {
          id: 'privacy-policy',
          title: 'Privacy Policy',
          subtitle: 'How we protect your data',
          icon: Eye,
          type: 'link',
        },
      ]
    },
    {
      id: 'account-actions',
      title: 'Account Actions',
      items: [
        {
          id: 'logout',
          title: 'Sign Out',
          subtitle: 'Sign out of your account',
          icon: LogOut,
          type: 'action',
          color: '#EF4444',
          onPress: handleLogout,
        },
      ]
    }
  ];

  const renderSettingItem = (item: SettingsItem) => {
    return (
      <TouchableOpacity
        key={item.id}
        style={styles.settingItem}
        onPress={item.onPress}
        disabled={item.type === 'toggle'}
      >
        <View style={styles.settingContent}>
          <View style={[styles.settingIcon, { 
            backgroundColor: item.color ? item.color + '20' : '#8B5CF6' + '20' 
          }]}>
            <item.icon size={20} color={item.color || '#8B5CF6'} />
          </View>
          <View style={styles.settingDetails}>
            <Text style={[styles.settingTitle, item.color && { color: item.color }]}>
              {item.title}
            </Text>
            {item.subtitle && (
              <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
            )}
          </View>
        </View>
        {item.type === 'toggle' ? (
          <Switch
            value={item.value}
            onValueChange={item.onPress}
            trackColor={{ false: '#374151', true: '#8B5CF6' }}
            thumbColor={item.value ? '#FFFFFF' : '#9CA3AF'}
          />
        ) : (
          <ChevronRight size={20} color="#6B7280" />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#1F2937', '#111827']}
        style={StyleSheet.absoluteFillObject}
      />
      
      <ScrollView 
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Settings size={28} color="#8B5CF6" />
            <View style={styles.headerText}>
              <Text style={styles.title}>Settings</Text>
              <Text style={styles.subtitle}>Customize your wellness experience</Text>
            </View>
          </View>
        </View>

        {/* Privacy First Badge */}
        <View style={styles.privacyBadgeContainer}>
          <View style={styles.privacyBadge}>
            <LinearGradient
              colors={['#10B981', '#059669']}
              style={styles.privacyBadgeGradient}
            >
              <Shield size={24} color="white" />
              <View style={styles.privacyBadgeText}>
                <Text style={styles.privacyBadgeTitle}>Privacy First</Text>
                <Text style={styles.privacyBadgeSubtitle}>
                  All your data stays on your device
                </Text>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* Settings Sections */}
        {settingsSections.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map(renderSettingItem)}
            </View>
          </View>
        ))}

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoTitle}>Mental Health Companion</Text>
          <Text style={styles.appInfoVersion}>Version 1.0.0</Text>
          <Text style={styles.appInfoDescription}>
            Your privacy-first wellness companion for better mental health
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1F2937',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 4,
  },
  privacyBadgeContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  privacyBadge: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  privacyBadgeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  privacyBadgeText: {
    flex: 1,
  },
  privacyBadgeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  privacyBadgeSubtitle: {
    fontSize: 14,
    color: '#E5E7EB',
    marginTop: 4,
  },
  section: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#9CA3AF',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: '#374151',
    borderRadius: 12,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#4B5563',
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingDetails: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  appInfo: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  appInfoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  appInfoVersion: {
    fontSize: 14,
    color: '#8B5CF6',
    marginBottom: 12,
  },
  appInfoDescription: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
  },
});