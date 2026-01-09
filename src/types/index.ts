export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category?: string;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  selectedAnswers: (number | null)[];
  isQuizComplete: boolean;
}

export type RootStackParamList = {
  Home: undefined;
  Quiz: undefined;
  Result: undefined;
};
