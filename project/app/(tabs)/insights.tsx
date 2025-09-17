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
import { 
  TrendingUp,
  Calendar,
  Heart,
  Brain,
  Target,
  Award,
  Activity,
  Clock,
  Zap,
  Moon,
  ChevronDown,
  ChevronUp
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface InsightCard {
  id: string;
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
  icon: any;
  color: string;
  gradient: string[];
}

export default function InsightsScreen() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('week');

  const timeRanges = [
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'quarter', label: '3 Months' },
  ];

  const insightCards: InsightCard[] = [
    {
      id: '1',
      title: 'Wellness Score',
      value: '78%',
      change: '+12%',
      trend: 'up',
      icon: Heart,
      color: '#EC4899',
      gradient: ['#EC4899', '#8B5CF6']
    },
    {
      id: '2',
      title: 'Focus Level',
      value: '85%',
      change: '+8%',
      trend: 'up',
      icon: Target,
      color: '#3B82F6',
      gradient: ['#3B82F6', '#1D4ED8']
    },
    {
      id: '3',
      title: 'Stress Management',
      value: '92%',
      change: '+15%',
      trend: 'up',
      icon: Brain,
      color: '#10B981',
      gradient: ['#10B981', '#059669']
    },
    {
      id: '4',
      title: 'Sleep Quality',
      value: '71%',
      change: '-3%',
      trend: 'down',
      icon: Moon,
      color: '#6366F1',
      gradient: ['#6366F1', '#8B5CF6']
    }
  ];

  const moodTrend = [
    { day: 'Mon', mood: 7 },
    { day: 'Tue', mood: 6 },
    { day: 'Wed', mood: 8 },
    { day: 'Thu', mood: 5 },
    { day: 'Fri', mood: 9 },
    { day: 'Sat', mood: 8 },
    { day: 'Sun', mood: 7 },
  ];

  const achievements = [
    {
      id: '1',
      title: '7-Day Streak',
      description: 'Completed daily check-ins',
      icon: Award,
      color: '#F59E0B',
      earned: true,
    },
    {
      id: '2',
      title: 'Mindful Master',
      description: '50 meditation sessions',
      icon: Brain,
      color: '#8B5CF6',
      earned: true,
    },
    {
      id: '3',
      title: 'Focus Champion',
      description: '20 focus sessions this month',
      icon: Target,
      color: '#3B82F6',
      earned: false,
      progress: 85,
    },
  ];

  const insights = [
    {
      id: '1',
      title: 'Peak Performance Hours',
      description: 'You tend to be most focused between 10 AM - 12 PM',
      icon: Clock,
      color: '#10B981',
    },
    {
      id: '2',
      title: 'Stress Patterns',
      description: 'Monday mornings show higher stress levels',
      icon: Activity,
      color: '#EF4444',
    },
    {
      id: '3',
      title: 'Recovery Recommendation',
      description: 'Consider scheduling breaks every 90 minutes',
      icon: Zap,
      color: '#F59E0B',
    },
  ];

  const renderMoodChart = () => {
    const maxMood = Math.max(...moodTrend.map(item => item.mood));
    
    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Mood Trend</Text>
          <Text style={styles.chartSubtitle}>This Week</Text>
        </View>
        <View style={styles.chart}>
          {moodTrend.map((item, index) => (
            <View key={index} style={styles.chartBar}>
              <View style={styles.barContainer}>
                <View 
                  style={[
                    styles.bar,
                    { 
                      height: (item.mood / maxMood) * 60,
                      backgroundColor: item.mood >= 7 ? '#10B981' : item.mood >= 5 ? '#F59E0B' : '#EF4444'
                    }
                  ]}
                />
              </View>
              <Text style={styles.chartLabel}>{item.day}</Text>
            </View>
          ))}
        </View>
      </View>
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
            <TrendingUp size={28} color="#8B5CF6" />
            <View style={styles.headerText}>
              <Text style={styles.title}>Insights</Text>
              <Text style={styles.subtitle}>Track your wellness journey and patterns</Text>
            </View>
          </View>
        </View>

        {/* Time Range Selector */}
        <View style={styles.timeRangeContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.timeRangeScroll}
          >
            {timeRanges.map((range) => (
              <TouchableOpacity
                key={range.id}
                style={[
                  styles.timeRangeButton,
                  selectedTimeRange === range.id && styles.selectedTimeRange
                ]}
                onPress={() => setSelectedTimeRange(range.id)}
              >
                <Text style={[
                  styles.timeRangeText,
                  selectedTimeRange === range.id && styles.selectedTimeRangeText
                ]}>
                  {range.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Insight Cards */}
        <View style={styles.cardsContainer}>
          <View style={styles.cardsGrid}>
            {insightCards.map((card) => (
              <View key={card.id} style={styles.insightCard}>
                <LinearGradient
                  colors={card.gradient}
                  style={styles.cardGradient}
                >
                  <View style={styles.cardContent}>
                    <View style={styles.cardHeader}>
                      <card.icon size={24} color="white" />
                      <View style={[styles.trendIcon, { 
                        backgroundColor: card.trend === 'up' ? '#10B981' : '#EF4444' 
                      }]}>
                        {card.trend === 'up' ? (
                          <ChevronUp size={12} color="white" />
                        ) : (
                          <ChevronDown size={12} color="white" />
                        )}
                      </View>
                    </View>
                    <Text style={styles.cardValue}>{card.value}</Text>
                    <Text style={styles.cardTitle}>{card.title}</Text>
                    <Text style={[styles.cardChange, {
                      color: card.trend === 'up' ? '#10B981' : '#EF4444'
                    }]}>
                      {card.change} from last {selectedTimeRange}
                    </Text>
                  </View>
                </LinearGradient>
              </View>
            ))}
          </View>
        </View>

        {/* Mood Chart */}
        <View style={styles.moodContainer}>
          {renderMoodChart()}
        </View>

        {/* Achievements */}
        <View style={styles.achievementsContainer}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsList}>
            {achievements.map((achievement) => (
              <View key={achievement.id} style={styles.achievementCard}>
                <View style={[styles.achievementIcon, { 
                  backgroundColor: achievement.earned ? achievement.color : '#4B5563',
                  opacity: achievement.earned ? 1 : 0.5
                }]}>
                  <achievement.icon size={24} color="white" />
                </View>
                <View style={styles.achievementContent}>
                  <Text style={styles.achievementTitle}>{achievement.title}</Text>
                  <Text style={styles.achievementDescription}>{achievement.description}</Text>
                  {achievement.progress && !achievement.earned && (
                    <View style={styles.progressContainer}>
                      <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${achievement.progress}%` }]} />
                      </View>
                      <Text style={styles.progressText}>{achievement.progress}%</Text>
                    </View>
                  )}
                </View>
                {achievement.earned && (
                  <View style={styles.earnedBadge}>
                    <Award size={16} color="#F59E0B" />
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* AI Insights */}
        <View style={styles.aiInsightsContainer}>
          <Text style={styles.sectionTitle}>AI Insights</Text>
          <Text style={styles.aiSubtitle}>Personalized recommendations based on your patterns</Text>
          
          {insights.map((insight) => (
            <View key={insight.id} style={styles.insightItem}>
              <View style={[styles.insightIcon, { backgroundColor: insight.color + '20' }]}>
                <insight.icon size={20} color={insight.color} />
              </View>
              <View style={styles.insightContent}>
                <Text style={styles.insightTitle}>{insight.title}</Text>
                <Text style={styles.insightDescription}>{insight.description}</Text>
              </View>
            </View>
          ))}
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
  timeRangeContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  timeRangeScroll: {
    gap: 12,
  },
  timeRangeButton: {
    backgroundColor: '#374151',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  selectedTimeRange: {
    backgroundColor: '#8B5CF6',
  },
  timeRangeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  selectedTimeRangeText: {
    color: '#FFFFFF',
  },
  cardsContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  insightCard: {
    width: (width - 52) / 2,
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardGradient: {
    flex: 1,
    padding: 16,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  trendIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#E5E7EB',
    marginBottom: 4,
  },
  cardChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  moodContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  chartContainer: {
    backgroundColor: '#374151',
    borderRadius: 16,
    padding: 20,
  },
  chartHeader: {
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  chartSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 4,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 80,
  },
  chartBar: {
    alignItems: 'center',
    flex: 1,
  },
  barContainer: {
    height: 60,
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  bar: {
    width: 20,
    borderRadius: 10,
  },
  chartLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  achievementsContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    padding: 16,
    borderRadius: 12,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#4B5563',
    borderRadius: 2,
    marginBottom: 4,
  },
  progressFill: {
    height: 4,
    backgroundColor: '#8B5CF6',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    color: '#8B5CF6',
    fontWeight: '500',
  },
  earnedBadge: {
    marginLeft: 12,
  },
  aiInsightsContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  aiSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 20,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#374151',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  insightIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  insightDescription: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 20,
  },
});