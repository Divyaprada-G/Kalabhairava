import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  Dimensions 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { RotateCcw, GraduationCap, Moon, Target, Users, Heart, ChevronRight, Clock, CircleCheck as CheckCircle } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface WellnessPath {
  id: string;
  title: string;
  description: string;
  duration: string;
  icon: any;
  gradient: string[];
  progress?: number;
  isActive?: boolean;
}

export default function WellnessScreen() {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  const wellnessPaths: WellnessPath[] = [
    {
      id: 'general-reset',
      title: 'General Reset',
      description: 'Journaling, reflection, and motivational content to rebalance your mental state',
      duration: '14 days',
      icon: RotateCcw,
      gradient: ['#8B5CF6', '#3B82F6'],
      progress: 0,
    },
    {
      id: 'exam-resilience',
      title: 'Exam Resilience',
      description: 'Focus protocols, stress-breathing, and learning strategies for academic success',
      duration: '21 days',
      icon: GraduationCap,
      gradient: ['#3B82F6', '#1D4ED8'],
      progress: 65,
      isActive: true,
    },
    {
      id: 'sleep-reset',
      title: 'Sleep Reset',
      description: 'Relaxation protocols, sleep patterns, and nighttime journaling for better rest',
      duration: '10 days',
      icon: Moon,
      gradient: ['#6366F1', '#8B5CF6'],
      progress: 0,
    },
    {
      id: 'focus-growth',
      title: 'Focus Growth',
      description: 'Productivity boost, flow protocols, and distraction management techniques',
      duration: '18 days',
      icon: Target,
      gradient: ['#10B981', '#059669'],
      progress: 0,
    },
    {
      id: 'social-recharge',
      title: 'Social Recharge',
      description: 'Building connections, communication skills, and social confidence',
      duration: '16 days',
      icon: Users,
      gradient: ['#EC4899', '#BE185D'],
      progress: 0,
    },
    {
      id: 'mental-health-support',
      title: 'Mental Health Support',
      description: 'Comprehensive wellness strategies for mental health maintenance',
      duration: '28 days',
      icon: Heart,
      gradient: ['#EF4444', '#DC2626'],
      progress: 0,
    },
  ];

  const handlePathSelect = (pathId: string) => {
    setSelectedPath(pathId);
    // In a real app, this would navigate to the path details or start the journey
  };

  const todaysProtocols = [
    {
      id: '1',
      title: 'Mindful Breathing',
      duration: '5 min',
      completed: true,
    },
    {
      id: '2',
      title: 'Study Focus Session',
      duration: '25 min',
      completed: false,
    },
    {
      id: '3',
      title: 'Evening Reflection',
      duration: '10 min',
      completed: false,
    },
  ];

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
          <Text style={styles.title}>Choose Your Path</Text>
          <Text style={styles.subtitle}>Select a wellness journey that fits your current needs</Text>
        </View>

        {/* Active Journey Status */}
        <View style={styles.activeJourneyContainer}>
          <Text style={styles.sectionTitle}>Current Journey</Text>
          <View style={styles.activeJourneyCard}>
            <LinearGradient
              colors={['#3B82F6', '#1D4ED8']}
              style={styles.activeJourneyGradient}
            >
              <View style={styles.activeJourneyContent}>
                <View style={styles.activeJourneyHeader}>
                  <GraduationCap size={24} color="white" />
                  <View style={styles.activeJourneyInfo}>
                    <Text style={styles.activeJourneyTitle}>Exam Resilience</Text>
                    <Text style={styles.activeJourneyProgress}>Day 9 of 21 • 65% complete</Text>
                  </View>
                </View>
                <View style={styles.progressBarContainer}>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: '65%' }]} />
                  </View>
                </View>
                <Text style={styles.activeJourneyDescription}>
                  Great progress! Today's focus is on stress management techniques.
                </Text>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* Today's Protocols */}
        <View style={styles.protocolsContainer}>
          <Text style={styles.sectionTitle}>Today's Protocols</Text>
          {todaysProtocols.map((protocol) => (
            <TouchableOpacity key={protocol.id} style={styles.protocolCard}>
              <View style={styles.protocolContent}>
                <View style={styles.protocolIcon}>
                  {protocol.completed ? (
                    <CheckCircle size={20} color="#10B981" />
                  ) : (
                    <Clock size={20} color="#6B7280" />
                  )}
                </View>
                <View style={styles.protocolDetails}>
                  <Text style={[
                    styles.protocolTitle,
                    protocol.completed && styles.protocolCompleted
                  ]}>
                    {protocol.title}
                  </Text>
                  <Text style={styles.protocolDuration}>{protocol.duration}</Text>
                </View>
                <ChevronRight size={20} color="#6B7280" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Wellness Paths Grid */}
        <View style={styles.pathsContainer}>
          <Text style={styles.sectionTitle}>All Wellness Paths</Text>
          <View style={styles.pathsGrid}>
            {wellnessPaths.map((path) => (
              <TouchableOpacity 
                key={path.id} 
                style={[
                  styles.pathCard,
                  selectedPath === path.id && styles.selectedPath
                ]}
                onPress={() => handlePathSelect(path.id)}
              >
                <LinearGradient
                  colors={path.gradient}
                  style={styles.pathGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.pathContent}>
                    <View style={styles.pathHeader}>
                      <path.icon size={28} color="white" />
                      {path.isActive && (
                        <View style={styles.activeBadge}>
                          <Text style={styles.activeBadgeText}>Active</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.pathTitle}>{path.title}</Text>
                    <Text style={styles.pathDescription}>{path.description}</Text>
                    <View style={styles.pathFooter}>
                      <Text style={styles.pathDuration}>{path.duration}</Text>
                      {path.progress && path.progress > 0 && (
                        <Text style={styles.pathProgress}>{path.progress}%</Text>
                      )}
                    </View>
                    {path.progress && path.progress > 0 && (
                      <View style={styles.pathProgressBar}>
                        <View style={[styles.pathProgressFill, { width: `${path.progress}%` }]} />
                      </View>
                    )}
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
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
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    fontWeight: '400',
  },
  activeJourneyContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  activeJourneyCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  activeJourneyGradient: {
    padding: 20,
  },
  activeJourneyContent: {
    gap: 12,
  },
  activeJourneyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  activeJourneyInfo: {
    flex: 1,
  },
  activeJourneyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  activeJourneyProgress: {
    fontSize: 14,
    color: '#E5E7EB',
    opacity: 0.8,
  },
  progressBarContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
  },
  progressFill: {
    height: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
  },
  activeJourneyDescription: {
    fontSize: 14,
    color: '#E5E7EB',
    lineHeight: 20,
  },
  protocolsContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  protocolCard: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  protocolContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  protocolIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4B5563',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  protocolDetails: {
    flex: 1,
  },
  protocolTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  protocolCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  protocolDuration: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  pathsContainer: {
    paddingHorizontal: 20,
  },
  pathsGrid: {
    gap: 16,
  },
  pathCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 4,
  },
  selectedPath: {
    transform: [{ scale: 0.98 }],
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  pathGradient: {
    padding: 20,
    minHeight: 160,
  },
  pathContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  pathHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  activeBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
  },
  pathTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  pathDescription: {
    fontSize: 14,
    color: '#E5E7EB',
    lineHeight: 20,
    opacity: 0.9,
    marginBottom: 16,
  },
  pathFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pathDuration: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pathProgress: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pathProgressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginTop: 8,
  },
  pathProgressFill: {
    height: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
});