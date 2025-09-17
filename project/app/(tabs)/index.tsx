import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  Dimensions,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Calendar,
  TrendingUp,
  Heart,
  Target,
  Clock,
  Shield,
  ChevronRight,
  Sparkles,
  Battery,
  Moon
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface WellnessCard {
  id: string;
  title: string;
  subtitle: string;
  progress?: number;
  icon: any;
  color: string;
  gradient: string[];
}

export default function HomeScreen() {
  const [timeOfDay, setTimeOfDay] = useState('');
  const [userName] = useState('Alex'); // This would come from user profile

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay('Morning');
    else if (hour < 17) setTimeOfDay('Afternoon');
    else setTimeOfDay('Evening');
  }, []);

  const wellnessCards: WellnessCard[] = [
    {
      id: '1',
      title: "Today's Focus",
      subtitle: 'Exam Resilience Journey',
      progress: 65,
      icon: Target,
      color: '#8B5CF6',
      gradient: ['#8B5CF6', '#3B82F6']
    },
    {
      id: '2',
      title: 'Mood Snapshot',
      subtitle: 'Feeling balanced',
      icon: Heart,
      color: '#EC4899',
      gradient: ['#EC4899', '#8B5CF6']
    },
    {
      id: '3',
      title: 'Wellness Streak',
      subtitle: '12 days strong',
      icon: Sparkles,
      color: '#10B981',
      gradient: ['#10B981', '#3B82F6']
    },
    {
      id: '4',
      title: 'Energy Level',
      subtitle: 'Moderately energized',
      progress: 72,
      icon: Battery,
      color: '#F59E0B',
      gradient: ['#F59E0B', '#EC4899']
    }
  ];

  const quickActions = [
    { id: '1', title: 'Quick Check-in', icon: Heart, color: '#EC4899' },
    { id: '2', title: 'Breathe 60s', icon: Moon, color: '#8B5CF6' },
    { id: '3', title: 'Focus 10min', icon: Target, color: '#3B82F6' },
    { id: '4', title: 'Crisis Support', icon: Shield, color: '#EF4444' }
  ];

  const handleQuickAction = (action: any) => {
    if (action.id === '4') {
      Alert.alert(
        'Crisis Support',
        'If you\'re experiencing a mental health crisis, please reach out immediately:\n\n• National Crisis Text Line: Text HOME to 741741\n• National Suicide Prevention Lifeline: 988\n• Campus Counseling Services\n\nYou matter and help is available.',
        [{ text: 'OK', style: 'default' }]
      );
    } else {
      Alert.alert('Coming Soon', `${action.title} feature will be available soon!`);
    }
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
          <Text style={styles.greeting}>Good {timeOfDay}, {userName}</Text>
          <Text style={styles.subtitle}>How are you feeling today?</Text>
        </View>

        {/* Wellness Cards Grid */}
        <View style={styles.cardsContainer}>
          {wellnessCards.map((card, index) => (
            <TouchableOpacity key={card.id} style={[
              styles.wellnessCard,
              index % 2 === 0 ? styles.leftCard : styles.rightCard
            ]}>
              <LinearGradient
                colors={card.gradient}
                style={styles.cardGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.cardContent}>
                  <card.icon size={24} color="white" />
                  <Text style={styles.cardTitle}>{card.title}</Text>
                  <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
                  {card.progress && (
                    <View style={styles.progressContainer}>
                      <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${card.progress}%` }]} />
                      </View>
                      <Text style={styles.progressText}>{card.progress}%</Text>
                    </View>
                  )}
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity 
                key={action.id} 
                style={styles.quickActionButton}
                onPress={() => handleQuickAction(action)}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.color + '20' }]}>
                  <action.icon size={24} color={action.color} />
                </View>
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Plan */}
        <View style={styles.planContainer}>
          <View style={styles.planHeader}>
            <Text style={styles.sectionTitle}>Today's Plan</Text>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
              <ChevronRight size={16} color="#8B5CF6" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.planCard}>
            <LinearGradient
              colors={['#374151', '#4B5563']}
              style={styles.planCardGradient}
            >
              <View style={styles.planContent}>
                <View style={styles.planIcon}>
                  <Clock size={20} color="#8B5CF6" />
                </View>
                <View style={styles.planDetails}>
                  <Text style={styles.planTitle}>Morning Meditation</Text>
                  <Text style={styles.planTime}>9:00 AM - 10 minutes</Text>
                </View>
                <TouchableOpacity style={styles.startButton}>
                  <Text style={styles.startButtonText}>Start</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.planCard}>
            <LinearGradient
              colors={['#374151', '#4B5563']}
              style={styles.planCardGradient}
            >
              <View style={styles.planContent}>
                <View style={styles.planIcon}>
                  <TrendingUp size={20} color="#10B981" />
                </View>
                <View style={styles.planDetails}>
                  <Text style={styles.planTitle}>Focus Session</Text>
                  <Text style={styles.planTime}>2:00 PM - 25 minutes</Text>
                </View>
                <TouchableOpacity style={styles.startButton}>
                  <Text style={styles.startButtonText}>Start</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* Upcoming Events */}
        <View style={styles.upcomingContainer}>
          <Text style={styles.sectionTitle}>Upcoming</Text>
          <View style={styles.eventCard}>
            <View style={styles.eventIcon}>
              <Calendar size={20} color="#F59E0B" />
            </View>
            <View style={styles.eventDetails}>
              <Text style={styles.eventTitle}>Weekly Check-in</Text>
              <Text style={styles.eventTime}>Tomorrow at 6:00 PM</Text>
            </View>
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
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    fontWeight: '400',
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  wellnessCard: {
    width: (width - 52) / 2,
    height: 140,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  leftCard: {
    marginRight: 6,
  },
  rightCard: {
    marginLeft: 6,
  },
  cardGradient: {
    flex: 1,
    padding: 16,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 8,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#E5E7EB',
    opacity: 0.8,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginBottom: 4,
  },
  progressFill: {
    height: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  quickActionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '500',
  },
  planContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 14,
    color: '#8B5CF6',
    fontWeight: '500',
    marginRight: 4,
  },
  planCard: {
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  planCardGradient: {
    padding: 16,
  },
  planContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  planDetails: {
    flex: 1,
  },
  planTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  planTime: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  startButton: {
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  startButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  upcomingContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    padding: 16,
    borderRadius: 12,
  },
  eventIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  eventDetails: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 14,
    color: '#9CA3AF',
  },
});