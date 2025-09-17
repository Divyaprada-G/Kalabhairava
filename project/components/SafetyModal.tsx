import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Linking,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Shield,
  Phone,
  MessageCircle,
  Users,
  Heart,
  X,
  ExternalLink,
  Clock,
} from 'lucide-react-native';

interface SafetyModalProps {
  visible: boolean;
  onClose: () => void;
}

interface CrisisResource {
  id: string;
  title: string;
  subtitle: string;
  phone?: string;
  text?: string;
  website?: string;
  icon: any;
  color: string;
  available?: string;
  urgent?: boolean;
}

export const SafetyModal: React.FC<SafetyModalProps> = ({ visible, onClose }) => {
  const [selectedTab, setSelectedTab] = useState<'immediate' | 'support' | 'resources'>('immediate');

  const immediateResources: CrisisResource[] = [
    {
      id: '1',
      title: 'Crisis Text Line',
      subtitle: 'Free, confidential support 24/7',
      text: '741741',
      icon: MessageCircle,
      color: '#8B5CF6',
      available: '24/7',
      urgent: true,
    },
    {
      id: '2',
      title: 'National Suicide Prevention Lifeline',
      subtitle: 'Talk to someone now',
      phone: '988',
      icon: Phone,
      color: '#EF4444',
      available: '24/7',
      urgent: true,
    },
    {
      id: '3',
      title: 'Crisis Chat',
      subtitle: 'Online chat support',
      website: 'https://suicidepreventionlifeline.org/chat/',
      icon: MessageCircle,
      color: '#3B82F6',
      available: '24/7',
    },
  ];

  const supportResources: CrisisResource[] = [
    {
      id: '1',
      title: 'Campus Counseling',
      subtitle: 'Free counseling services',
      phone: 'Your Campus Number',
      icon: Users,
      color: '#10B981',
      available: 'Mon-Fri 9AM-5PM',
    },
    {
      id: '2',
      title: 'Student Health Center',
      subtitle: 'Mental health services',
      phone: 'Your Campus Number',
      icon: Heart,
      color: '#EC4899',
      available: 'Mon-Fri 8AM-6PM',
    },
  ];

  const handlePhoneCall = (phone: string) => {
    Alert.alert(
      'Call ' + phone,
      'This will dial the crisis support number.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => Linking.openURL(`tel:${phone}`) }
      ]
    );
  };

  const handleTextMessage = (number: string) => {
    Alert.alert(
      'Text HOME to ' + number,
      'This will open your messaging app.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Messages', onPress: () => Linking.openURL(`sms:${number}`) }
      ]
    );
  };

  const handleWebsite = (url: string) => {
    Linking.openURL(url);
  };

  const renderResourceCard = (resource: CrisisResource) => (
    <View key={resource.id} style={[
      styles.resourceCard,
      resource.urgent && styles.urgentCard
    ]}>
      <View style={styles.resourceHeader}>
        <View style={[styles.resourceIcon, { backgroundColor: resource.color + '20' }]}>
          <resource.icon size={24} color={resource.color} />
        </View>
        <View style={styles.resourceInfo}>
          <Text style={[styles.resourceTitle, resource.urgent && styles.urgentTitle]}>
            {resource.title}
          </Text>
          <Text style={styles.resourceSubtitle}>{resource.subtitle}</Text>
          {resource.available && (
            <View style={styles.availabilityContainer}>
              <Clock size={14} color="#9CA3AF" />
              <Text style={styles.availabilityText}>{resource.available}</Text>
            </View>
          )}
        </View>
      </View>
      
      <View style={styles.resourceActions}>
        {resource.phone && (
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: resource.color }]}
            onPress={() => handlePhoneCall(resource.phone!)}
          >
            <Phone size={16} color="white" />
            <Text style={styles.actionButtonText}>Call {resource.phone}</Text>
          </TouchableOpacity>
        )}
        
        {resource.text && (
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: resource.color }]}
            onPress={() => handleTextMessage(resource.text!)}
          >
            <MessageCircle size={16} color="white" />
            <Text style={styles.actionButtonText}>Text HOME to {resource.text}</Text>
          </TouchableOpacity>
        )}
        
        {resource.website && (
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: resource.color }]}
            onPress={() => handleWebsite(resource.website!)}
          >
            <ExternalLink size={16} color="white" />
            <Text style={styles.actionButtonText}>Open Website</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const tabs = [
    { id: 'immediate', label: 'Immediate Help', urgent: true },
    { id: 'support', label: 'Campus Support' },
    { id: 'resources', label: 'Resources' },
  ] as const;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen">
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={['#1F2937', '#111827']}
          style={StyleSheet.absoluteFillObject}
        />
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Shield size={28} color="#EF4444" />
            <View style={styles.headerText}>
              <Text style={styles.title}>Crisis Support</Text>
              <Text style={styles.subtitle}>You matter. Help is available.</Text>
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <X size={24} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Emergency Banner */}
        <View style={styles.emergencyBanner}>
          <LinearGradient
            colors={['#EF4444', '#DC2626']}
            style={styles.emergencyBannerGradient}
          >
            <Text style={styles.emergencyText}>
              If you're in immediate danger, call 911
            </Text>
          </LinearGradient>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                selectedTab === tab.id && styles.activeTab,
                tab.urgent && styles.urgentTab
              ]}
              onPress={() => setSelectedTab(tab.id)}
            >
              <Text style={[
                styles.tabText,
                selectedTab === tab.id && styles.activeTabText,
                tab.urgent && styles.urgentTabText
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {selectedTab === 'immediate' && (
            <View style={styles.tabContent}>
              <Text style={styles.contentDescription}>
                If you're having thoughts of suicide or self-harm, please reach out for help immediately. These resources are available 24/7.
              </Text>
              {immediateResources.map(renderResourceCard)}
            </View>
          )}

          {selectedTab === 'support' && (
            <View style={styles.tabContent}>
              <Text style={styles.contentDescription}>
                Your campus provides free mental health support services for students.
              </Text>
              {supportResources.map(renderResourceCard)}
              
              <View style={styles.tipCard}>
                <Heart size={20} color="#EC4899" />
                <Text style={styles.tipText}>
                  Many campus services offer same-day appointments for urgent situations. Don't hesitate to call and explain your needs.
                </Text>
              </View>
            </View>
          )}

          {selectedTab === 'resources' && (
            <View style={styles.tabContent}>
              <Text style={styles.contentDescription}>
                Additional resources for ongoing mental health support and information.
              </Text>
              
              <View style={styles.infoCard}>
                <Text style={styles.infoCardTitle}>Remember:</Text>
                <Text style={styles.infoCardText}>
                  • You are not alone{'\n'}
                  • These feelings are temporary{'\n'}
                  • Help is available and effective{'\n'}
                  • Recovery is possible{'\n'}
                  • Your life has value and meaning
                </Text>
              </View>

              <View style={styles.infoCard}>
                <Text style={styles.infoCardTitle}>When to Seek Help:</Text>
                <Text style={styles.infoCardText}>
                  • Having thoughts of suicide or self-harm{'\n'}
                  • Feeling hopeless or trapped{'\n'}
                  • Experiencing severe mood changes{'\n'}
                  • Using alcohol or drugs to cope{'\n'}
                  • Withdrawing from friends and activities
                </Text>
              </View>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1F2937',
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
  closeButton: {
    padding: 8,
  },
  emergencyBanner: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  emergencyBannerGradient: {
    padding: 16,
    alignItems: 'center',
  },
  emergencyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 8,
  },
  tab: {
    flex: 1,
    backgroundColor: '#374151',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#8B5CF6',
  },
  urgentTab: {
    backgroundColor: '#EF4444',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  urgentTabText: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  tabContent: {
    padding: 20,
  },
  contentDescription: {
    fontSize: 16,
    color: '#E5E7EB',
    lineHeight: 24,
    marginBottom: 24,
    textAlign: 'center',
  },
  resourceCard: {
    backgroundColor: '#374151',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  urgentCard: {
    borderColor: '#EF4444',
    backgroundColor: '#3F1F1F',
  },
  resourceHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 12,
  },
  resourceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  urgentTitle: {
    color: '#FCA5A5',
  },
  resourceSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  availabilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  availabilityText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  resourceActions: {
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#374151',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    gap: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#E5E7EB',
    lineHeight: 20,
  },
  infoCard: {
    backgroundColor: '#374151',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  infoCardText: {
    fontSize: 14,
    color: '#E5E7EB',
    lineHeight: 22,
  },
});