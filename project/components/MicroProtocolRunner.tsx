import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Pause, Square, RotateCcw, CircleCheck as CheckCircle, Zap, Waves, Target, Moon } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

interface MicroProtocol {
  id: string;
  title: string;
  description: string;
  duration: number; // in seconds
  type: 'breathing' | 'focus' | 'relaxation' | 'mindfulness';
  icon: any;
  color: string;
  gradient: string[];
  steps: ProtocolStep[];
}

interface ProtocolStep {
  id: string;
  instruction: string;
  duration: number;
  type: 'inhale' | 'hold' | 'exhale' | 'instruction' | 'pause';
}

interface MicroProtocolRunnerProps {
  protocol: MicroProtocol;
  onComplete: () => void;
  onClose: () => void;
}

export const MicroProtocolRunner: React.FC<MicroProtocolRunnerProps> = ({ 
  protocol, 
  onComplete, 
  onClose 
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(protocol.steps[0]?.duration || 0);
  const [totalTimeRemaining, setTotalTimeRemaining] = useState(protocol.duration);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const breathingAnimation = new Animated.Value(0);
  const progressAnimation = new Animated.Value(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && !isCompleted) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            // Move to next step
            const nextStep = currentStep + 1;
            if (nextStep >= protocol.steps.length) {
              // Protocol completed
              setIsCompleted(true);
              setIsRunning(false);
              onComplete();
              return 0;
            } else {
              setCurrentStep(nextStep);
              return protocol.steps[nextStep].duration;
            }
          }
          return prev - 1;
        });
        
        setTotalTimeRemaining((prev) => Math.max(0, prev - 1));
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, currentStep, protocol.steps.length, onComplete, isCompleted]);

  useEffect(() => {
    // Animate breathing circle
    if (isRunning && protocol.type === 'breathing') {
      const step = protocol.steps[currentStep];
      if (step) {
        if (step.type === 'inhale') {
          Animated.timing(breathingAnimation, {
            toValue: 1,
            duration: step.duration * 1000,
            useNativeDriver: true,
          }).start();
        } else if (step.type === 'exhale') {
          Animated.timing(breathingAnimation, {
            toValue: 0,
            duration: step.duration * 1000,
            useNativeDriver: true,
          }).start();
        }
      }
    }
  }, [currentStep, isRunning, protocol.type, breathingAnimation]);

  useEffect(() => {
    // Update progress animation
    const progress = 1 - (totalTimeRemaining / protocol.duration);
    Animated.timing(progressAnimation, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [totalTimeRemaining, protocol.duration, progressAnimation]);

  const handlePlayPause = () => {
    setIsRunning(!isRunning);
  };

  const handleStop = () => {
    setIsRunning(false);
    setCurrentStep(0);
    setTimeRemaining(protocol.steps[0]?.duration || 0);
    setTotalTimeRemaining(protocol.duration);
    setIsCompleted(false);
    breathingAnimation.setValue(0);
    progressAnimation.setValue(0);
  };

  const handleRestart = () => {
    handleStop();
    setIsRunning(true);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentStepData = protocol.steps[currentStep];
  const breathingScale = breathingAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.3],
  });

  const breathingOpacity = breathingAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 1],
  });

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={protocol.gradient}
        style={StyleSheet.absoluteFillObject}
      />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Square size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.title}>{protocol.title}</Text>
          <Text style={styles.description}>{protocol.description}</Text>
        </View>
      </View>

      {/* Progress Ring */}
      <View style={styles.progressContainer}>
        <View style={styles.progressRing}>
          <Animated.View
            style={[
              styles.progressRingInner,
              {
                borderColor: 'rgba(255, 255, 255, 0.3)',
              }
            ]}
          >
            <Animated.View
              style={[
                StyleSheet.absoluteFill,
                styles.progressRingFill,
                {
                  borderColor: 'white',
                  transform: [{
                    rotate: progressAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '360deg'],
                    })
                  }]
                }
              ]}
            />
          </Animated.View>
        </View>
        <Text style={styles.timeRemaining}>
          {formatTime(totalTimeRemaining)}
        </Text>
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        {protocol.type === 'breathing' && !isCompleted && (
          <View style={styles.breathingContainer}>
            <Animated.View
              style={[
                styles.breathingCircle,
                {
                  transform: [{ scale: breathingScale }],
                  opacity: breathingOpacity,
                }
              ]}
            >
              <Waves size={60} color="white" />
            </Animated.View>
            <Text style={styles.breathingInstruction}>
              {currentStepData?.instruction || 'Get ready...'}
            </Text>
            <Text style={styles.stepTimer}>
              {timeRemaining}s
            </Text>
          </View>
        )}

        {protocol.type !== 'breathing' && !isCompleted && (
          <View style={styles.instructionContainer}>
            <View style={styles.protocolIcon}>
              <protocol.icon size={80} color="white" />
            </View>
            <Text style={styles.instruction}>
              {currentStepData?.instruction || 'Follow the instructions'}
            </Text>
            <Text style={styles.stepCounter}>
              Step {currentStep + 1} of {protocol.steps.length}
            </Text>
          </View>
        )}

        {isCompleted && (
          <View style={styles.completedContainer}>
            <CheckCircle size={80} color="white" />
            <Text style={styles.completedTitle}>Well Done!</Text>
            <Text style={styles.completedMessage}>
              You've completed the {protocol.title} protocol. 
              Take a moment to notice how you feel.
            </Text>
          </View>
        )}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        {!isCompleted ? (
          <>
            <TouchableOpacity 
              style={styles.controlButton}
              onPress={handleStop}
            >
              <Square size={24} color="white" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.controlButton, styles.primaryButton]}
              onPress={handlePlayPause}
            >
              {isRunning ? (
                <Pause size={32} color="white" />
              ) : (
                <Play size={32} color="white" />
              )}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.controlButton}
              onPress={handleRestart}
            >
              <RotateCcw size={24} color="white" />
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity 
            style={[styles.controlButton, styles.primaryButton, styles.finishButton]}
            onPress={onClose}
          >
            <Text style={styles.finishButtonText}>Finish</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1F2937',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    gap: 16,
  },
  closeButton: {
    padding: 8,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  description: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  progressContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  progressRing: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  progressRingInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressRingFill: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  timeRemaining: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  breathingContainer: {
    alignItems: 'center',
  },
  breathingCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  breathingInstruction: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  stepTimer: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  instructionContainer: {
    alignItems: 'center',
  },
  protocolIcon: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  instruction: {
    fontSize: 20,
    fontWeight: '500',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 16,
  },
  stepCounter: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
  },
  completedContainer: {
    alignItems: 'center',
  },
  completedTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 24,
    marginBottom: 16,
  },
  completedMessage: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 24,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingBottom: 40,
    gap: 20,
  },
  controlButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  finishButton: {
    width: 120,
    paddingHorizontal: 24,
  },
  finishButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

// Example protocols data
export const sampleProtocols: MicroProtocol[] = [
  {
    id: '1',
    title: 'Breathe 60s',
    description: 'Quick breathing exercise to reduce stress',
    duration: 60,
    type: 'breathing',
    icon: Waves,
    color: '#8B5CF6',
    gradient: ['#8B5CF6', '#3B82F6'],
    steps: [
      { id: '1', instruction: 'Get ready to breathe', duration: 3, type: 'instruction' },
      { id: '2', instruction: 'Inhale slowly', duration: 4, type: 'inhale' },
      { id: '3', instruction: 'Hold', duration: 2, type: 'hold' },
      { id: '4', instruction: 'Exhale slowly', duration: 6, type: 'exhale' },
      { id: '5', instruction: 'Inhale slowly', duration: 4, type: 'inhale' },
      { id: '6', instruction: 'Hold', duration: 2, type: 'hold' },
      { id: '7', instruction: 'Exhale slowly', duration: 6, type: 'exhale' },
      { id: '8', instruction: 'Inhale slowly', duration: 4, type: 'inhale' },
      { id: '9', instruction: 'Hold', duration: 2, type: 'hold' },
      { id: '10', instruction: 'Exhale slowly', duration: 6, type: 'exhale' },
      { id: '11', instruction: 'Inhale slowly', duration: 4, type: 'inhale' },
      { id: '12', instruction: 'Hold', duration: 2, type: 'hold' },
      { id: '13', instruction: 'Exhale slowly', duration: 6, type: 'exhale' },
      { id: '14', instruction: 'Take a moment', duration: 9, type: 'pause' },
    ]
  },
  {
    id: '2',
    title: 'Focus 10min',
    description: 'Concentration exercise for better focus',
    duration: 600,
    type: 'focus',
    icon: Target,
    color: '#10B981',
    gradient: ['#10B981', '#059669'],
    steps: [
      { id: '1', instruction: 'Find a comfortable position and close your eyes', duration: 30, type: 'instruction' },
      { id: '2', instruction: 'Focus on your breathing, notice each inhale and exhale', duration: 120, type: 'instruction' },
      { id: '3', instruction: 'When your mind wanders, gently bring attention back to your breath', duration: 180, type: 'instruction' },
      { id: '4', instruction: 'Continue focusing on your breath, staying present in this moment', duration: 180, type: 'instruction' },
      { id: '5', instruction: 'Take three deep breaths and slowly open your eyes', duration: 90, type: 'instruction' },
    ]
  }
];