import { StatusBar } from 'expo-status-bar';
import { QuizProvider } from './src/context/QuizContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <QuizProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </QuizProvider>
  );
}
