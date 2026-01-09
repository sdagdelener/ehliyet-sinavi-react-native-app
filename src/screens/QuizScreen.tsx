import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useQuiz } from '../context/QuizContext';

type QuizScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Quiz'>;
};

export default function QuizScreen({ navigation }: QuizScreenProps) {
  const { state, selectAnswer, nextQuestion, getCurrentQuestion } = useQuiz();
  const currentQuestion = getCurrentQuestion();

  const selectedAnswer = state.selectedAnswers[state.currentQuestionIndex];
  const hasAnswered = selectedAnswer !== null;

  const handleSelectAnswer = (index: number) => {
    if (!hasAnswered) {
      selectAnswer(index);
    }
  };

  const handleNext = () => {
    if (state.currentQuestionIndex === state.questions.length - 1) {
      nextQuestion();
      navigation.replace('Result');
    } else {
      nextQuestion();
    }
  };

  if (!currentQuestion) {
    return null;
  }

  const getOptionStyle = (index: number) => {
    if (!hasAnswered) {
      return styles.option;
    }

    if (index === currentQuestion.correctAnswer) {
      return [styles.option, styles.correctOption];
    }

    if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
      return [styles.option, styles.wrongOption];
    }

    return styles.option;
  };

  const getOptionTextStyle = (index: number) => {
    if (!hasAnswered) {
      return styles.optionText;
    }

    if (index === currentQuestion.correctAnswer) {
      return [styles.optionText, styles.correctOptionText];
    }

    if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
      return [styles.optionText, styles.wrongOptionText];
    }

    return styles.optionText;
  };

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((state.currentQuestionIndex + 1) / state.questions.length) * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {state.currentQuestionIndex + 1} / {state.questions.length}
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {currentQuestion.category && (
          <Text style={styles.category}>{currentQuestion.category}</Text>
        )}

        <Text style={styles.question}>{currentQuestion.question}</Text>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={getOptionStyle(index)}
              onPress={() => handleSelectAnswer(index)}
              disabled={hasAnswered}
            >
              <Text style={styles.optionLetter}>
                {String.fromCharCode(65 + index)}
              </Text>
              <Text style={getOptionTextStyle(index)}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {hasAnswered && (
          <View style={styles.feedbackContainer}>
            {selectedAnswer === currentQuestion.correctAnswer ? (
              <Text style={styles.correctFeedback}>Doğru cevap!</Text>
            ) : (
              <Text style={styles.wrongFeedback}>
                Yanlış! Doğru cevap: {String.fromCharCode(65 + currentQuestion.correctAnswer)}
              </Text>
            )}
          </View>
        )}
      </ScrollView>

      {hasAnswered && (
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {state.currentQuestionIndex === state.questions.length - 1
              ? 'Sonuçları Gör'
              : 'Sonraki Soru'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  progressContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3498db',
    borderRadius: 4,
  },
  progressText: {
    textAlign: 'center',
    marginTop: 8,
    color: '#7f8c8d',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  category: {
    fontSize: 14,
    color: '#3498db',
    fontWeight: '500',
    marginBottom: 8,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 24,
    lineHeight: 28,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  correctOption: {
    borderColor: '#27ae60',
    backgroundColor: '#e8f8f0',
  },
  wrongOption: {
    borderColor: '#e74c3c',
    backgroundColor: '#fdf2f2',
  },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    textAlign: 'center',
    lineHeight: 32,
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    marginRight: 12,
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  correctOptionText: {
    color: '#27ae60',
    fontWeight: '500',
  },
  wrongOptionText: {
    color: '#e74c3c',
  },
  feedbackContainer: {
    marginTop: 20,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  correctFeedback: {
    fontSize: 18,
    fontWeight: '600',
    color: '#27ae60',
  },
  wrongFeedback: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e74c3c',
    textAlign: 'center',
  },
  nextButton: {
    backgroundColor: '#3498db',
    margin: 20,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
