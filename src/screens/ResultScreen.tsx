import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useQuiz } from '../context/QuizContext';

type ResultScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Result'>;
};

export default function ResultScreen({ navigation }: ResultScreenProps) {
  const { state, resetQuiz } = useQuiz();

  const percentage = Math.round((state.score / state.questions.length) * 100);
  const passed = percentage >= 70;

  const handleRestart = () => {
    resetQuiz();
    navigation.replace('Home');
  };

  const getResultColor = () => {
    if (percentage >= 70) return '#27ae60';
    if (percentage >= 50) return '#f39c12';
    return '#e74c3c';
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={[styles.resultCard, { borderColor: getResultColor() }]}>
        <Text style={styles.resultTitle}>Sınav Sonucu</Text>

        <View style={styles.scoreCircle}>
          <Text style={[styles.scorePercentage, { color: getResultColor() }]}>
            %{percentage}
          </Text>
          <Text style={styles.scoreText}>
            {state.score} / {state.questions.length}
          </Text>
        </View>

        <Text style={[styles.resultStatus, { color: getResultColor() }]}>
          {passed ? 'BAŞARILI' : 'BAŞARISIZ'}
        </Text>

        <Text style={styles.resultMessage}>
          {passed
            ? 'Tebrikler! Sınavı başarıyla geçtiniz.'
            : 'Üzgünüz, sınavı geçemediniz. Tekrar deneyebilirsiniz.'}
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Özet</Text>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Toplam Soru:</Text>
          <Text style={styles.summaryValue}>{state.questions.length}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Doğru Cevap:</Text>
          <Text style={[styles.summaryValue, { color: '#27ae60' }]}>{state.score}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Yanlış Cevap:</Text>
          <Text style={[styles.summaryValue, { color: '#e74c3c' }]}>
            {state.questions.length - state.score}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Geçme Notu:</Text>
          <Text style={styles.summaryValue}>%70</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.restartButton} onPress={handleRestart}>
        <Text style={styles.restartButtonText}>Tekrar Dene</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    padding: 20,
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 3,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  scoreCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  scorePercentage: {
    fontSize: 42,
    fontWeight: 'bold',
  },
  scoreText: {
    fontSize: 18,
    color: '#7f8c8d',
    marginTop: 4,
  },
  resultStatus: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  resultMessage: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  summaryLabel: {
    fontSize: 16,
    color: '#555',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  restartButton: {
    backgroundColor: '#3498db',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  restartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
