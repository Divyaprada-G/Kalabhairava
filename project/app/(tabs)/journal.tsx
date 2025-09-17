import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  TextInput,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  PenTool,
  Heart,
  Brain,
  Zap,
  Send,
  Smile,
  Meh,
  Frown,
  Calendar,
  TrendingUp
} from 'lucide-react-native';

interface JournalEntry {
  id: string;
  date: string;
  mood: 'happy' | 'neutral' | 'sad';
  content: string;
  tags: string[];
}

interface MoodOption {
  id: 'happy' | 'neutral' | 'sad';
  label: string;
  icon: any;
  color: string;
}

export default function JournalScreen() {
  const [selectedMood, setSelectedMood] = useState<'happy' | 'neutral' | 'sad' | null>(null);
  const [journalText, setJournalText] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const moodOptions: MoodOption[] = [
    { id: 'happy', label: 'Good', icon: Smile, color: '#10B981' },
    { id: 'neutral', label: 'Okay', icon: Meh, color: '#F59E0B' },
    { id: 'sad', label: 'Difficult', icon: Frown, color: '#EF4444' },
  ];

  const emotionTags = [
    'Anxious', 'Stressed', 'Grateful', 'Excited', 'Tired', 'Focused',
    'Overwhelmed', 'Calm', 'Motivated', 'Lonely', 'Confident', 'Worried'
  ];

  const recentEntries: JournalEntry[] = [
    {
      id: '1',
      date: 'Yesterday',
      mood: 'neutral',
      content: 'Had a challenging study session today. The material is getting more complex, but I managed to stay focused for most of it. Taking breaks helped.',
      tags: ['Focused', 'Stressed']
    },
    {
      id: '2',
      date: '2 days ago',
      mood: 'happy',
      content: 'Great day! Finished my project early and had time to relax. Feeling accomplished and ready for tomorrow.',
      tags: ['Motivated', 'Grateful']
    }
  ];

  const handleMoodSelect = (mood: 'happy' | 'neutral' | 'sad') => {
    setSelectedMood(mood);
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleSaveEntry = () => {
    if (!selectedMood || !journalText.trim()) return;
    
    // In a real app, this would save to local storage or backend
    console.log('Saving entry:', {
      mood: selectedMood,
      content: journalText,
      tags: selectedTags,
      date: new Date().toISOString()
    });

    // Reset form
    setSelectedMood(null);
    setJournalText('');
    setSelectedTags([]);
  };

  const reflectionPrompts = [
    "What's one thing I'm grateful for today?",
    "How did I handle stress today?",
    "What would I like to improve tomorrow?",
    "What made me feel most energized?",
    "How did I practice self-care today?"
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#1F2937', '#111827']}
        style={StyleSheet.absoluteFillObject}
      />
      
      <KeyboardAvoidingView 
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <PenTool size={28} color="#8B5CF6" />
              <View style={styles.headerText}>
                <Text style={styles.title}>Daily Journal</Text>
                <Text style={styles.subtitle}>Reflect on your day and track your wellbeing</Text>
              </View>
            </View>
          </View>

          {/* Mood Selection */}
          <View style={styles.moodContainer}>
            <Text style={styles.sectionTitle}>How are you feeling?</Text>
            <View style={styles.moodOptions}>
              {moodOptions.map((mood) => (
                <TouchableOpacity
                  key={mood.id}
                  style={[
                    styles.moodOption,
                    selectedMood === mood.id && styles.selectedMoodOption
                  ]}
                  onPress={() => handleMoodSelect(mood.id)}
                >
                  <View style={[styles.moodIcon, { backgroundColor: mood.color + '20' }]}>
                    <mood.icon size={32} color={mood.color} />
                  </View>
                  <Text style={[
                    styles.moodLabel,
                    selectedMood === mood.id && styles.selectedMoodLabel
                  ]}>
                    {mood.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Journal Entry */}
          <View style={styles.journalContainer}>
            <Text style={styles.sectionTitle}>What's on your mind?</Text>
            <View style={styles.journalInputContainer}>
              <TextInput
                style={styles.journalInput}
                placeholder="Share your thoughts, feelings, or what happened today..."
                placeholderTextColor="#9CA3AF"
                multiline
                value={journalText}
                onChangeText={setJournalText}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Emotion Tags */}
          <View style={styles.tagsContainer}>
            <Text style={styles.sectionTitle}>Tag your emotions</Text>
            <View style={styles.tagsGrid}>
              {emotionTags.map((tag) => (
                <TouchableOpacity
                  key={tag}
                  style={[
                    styles.emotionTag,
                    selectedTags.includes(tag) && styles.selectedTag
                  ]}
                  onPress={() => handleTagToggle(tag)}
                >
                  <Text style={[
                    styles.tagText,
                    selectedTags.includes(tag) && styles.selectedTagText
                  ]}>
                    {tag}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Reflection Prompts */}
          <View style={styles.promptsContainer}>
            <Text style={styles.sectionTitle}>Reflection Prompts</Text>
            {reflectionPrompts.slice(0, 3).map((prompt, index) => (
              <TouchableOpacity key={index} style={styles.promptCard}>
                <Text style={styles.promptText}>{prompt}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Recent Entries */}
          <View style={styles.recentContainer}>
            <View style={styles.recentHeader}>
              <Text style={styles.sectionTitle}>Recent Entries</Text>
              <TouchableOpacity style={styles.viewAllButton}>
                <Calendar size={16} color="#8B5CF6" />
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            {recentEntries.map((entry) => (
              <View key={entry.id} style={styles.entryCard}>
                <View style={styles.entryHeader}>
                  <View style={styles.entryMood}>
                    {entry.mood === 'happy' && <Smile size={20} color="#10B981" />}
                    {entry.mood === 'neutral' && <Meh size={20} color="#F59E0B" />}
                    {entry.mood === 'sad' && <Frown size={20} color="#EF4444" />}
                  </View>
                  <Text style={styles.entryDate}>{entry.date}</Text>
                </View>
                <Text style={styles.entryContent} numberOfLines={3}>
                  {entry.content}
                </Text>
                <View style={styles.entryTags}>
                  {entry.tags.map((tag) => (
                    <View key={tag} style={styles.entryTag}>
                      <Text style={styles.entryTagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Save Button */}
        <View style={styles.saveContainer}>
          <TouchableOpacity 
            style={[
              styles.saveButton,
              (!selectedMood || !journalText.trim()) && styles.saveButtonDisabled
            ]}
            onPress={handleSaveEntry}
            disabled={!selectedMood || !journalText.trim()}
          >
            <LinearGradient
              colors={
                selectedMood && journalText.trim() 
                  ? ['#8B5CF6', '#3B82F6'] 
                  : ['#4B5563', '#374151']
              }
              style={styles.saveButtonGradient}
            >
              <Send size={20} color="white" />
              <Text style={styles.saveButtonText}>Save Entry</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1F2937',
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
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
  moodContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  moodOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  moodOption: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#374151',
    flex: 1,
    marginHorizontal: 8,
  },
  selectedMoodOption: {
    backgroundColor: '#8B5CF6',
  },
  moodIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  selectedMoodLabel: {
    color: '#FFFFFF',
  },
  journalContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  journalInputContainer: {
    backgroundColor: '#374151',
    borderRadius: 16,
    padding: 16,
  },
  journalInput: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 24,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  tagsContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  tagsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  emotionTag: {
    backgroundColor: '#374151',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 8,
  },
  selectedTag: {
    backgroundColor: '#8B5CF6',
  },
  tagText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  selectedTagText: {
    color: '#FFFFFF',
  },
  promptsContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  promptCard: {
    backgroundColor: '#374151',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  promptText: {
    fontSize: 14,
    color: '#E5E7EB',
    lineHeight: 20,
  },
  recentContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewAllText: {
    fontSize: 14,
    color: '#8B5CF6',
    fontWeight: '500',
  },
  entryCard: {
    backgroundColor: '#374151',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  entryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  entryMood: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4B5563',
    alignItems: 'center',
    justifyContent: 'center',
  },
  entryDate: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  entryContent: {
    fontSize: 14,
    color: '#E5E7EB',
    lineHeight: 20,
    marginBottom: 12,
  },
  entryTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  entryTag: {
    backgroundColor: '#4B5563',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  entryTagText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  saveContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#1F2937',
  },
  saveButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});