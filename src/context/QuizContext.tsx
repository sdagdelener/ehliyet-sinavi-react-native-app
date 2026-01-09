import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Question, QuizState } from '../types';
import { questions as defaultQuestions } from '../data/questions';

type QuizAction =
  | { type: 'START_QUIZ' }
  | { type: 'SELECT_ANSWER'; payload: number }
  | { type: 'NEXT_QUESTION' }
  | { type: 'RESET_QUIZ' };

interface QuizContextType {
  state: QuizState;
  startQuiz: () => void;
  selectAnswer: (answerIndex: number) => void;
  nextQuestion: () => void;
  resetQuiz: () => void;
  getCurrentQuestion: () => Question | null;
}

const initialState: QuizState = {
  questions: defaultQuestions,
  currentQuestionIndex: 0,
  score: 0,
  selectedAnswers: [],
  isQuizComplete: false,
};

const QuizContext = createContext<QuizContextType | undefined>(undefined);

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'START_QUIZ':
      return {
        ...initialState,
        questions: defaultQuestions,
        selectedAnswers: new Array(defaultQuestions.length).fill(null),
      };

    case 'SELECT_ANSWER': {
      const newSelectedAnswers = [...state.selectedAnswers];
      newSelectedAnswers[state.currentQuestionIndex] = action.payload;

      const currentQuestion = state.questions[state.currentQuestionIndex];
      const isCorrect = action.payload === currentQuestion.correctAnswer;
      const wasAlreadyAnswered = state.selectedAnswers[state.currentQuestionIndex] !== null;

      return {
        ...state,
        selectedAnswers: newSelectedAnswers,
        score: wasAlreadyAnswered ? state.score : (isCorrect ? state.score + 1 : state.score),
      };
    }

    case 'NEXT_QUESTION': {
      const nextIndex = state.currentQuestionIndex + 1;
      const isComplete = nextIndex >= state.questions.length;

      return {
        ...state,
        currentQuestionIndex: isComplete ? state.currentQuestionIndex : nextIndex,
        isQuizComplete: isComplete,
      };
    }

    case 'RESET_QUIZ':
      return {
        ...initialState,
        selectedAnswers: new Array(defaultQuestions.length).fill(null),
      };

    default:
      return state;
  }
}

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quizReducer, {
    ...initialState,
    selectedAnswers: new Array(defaultQuestions.length).fill(null),
  });

  const startQuiz = () => dispatch({ type: 'START_QUIZ' });
  const selectAnswer = (answerIndex: number) => dispatch({ type: 'SELECT_ANSWER', payload: answerIndex });
  const nextQuestion = () => dispatch({ type: 'NEXT_QUESTION' });
  const resetQuiz = () => dispatch({ type: 'RESET_QUIZ' });

  const getCurrentQuestion = (): Question | null => {
    if (state.currentQuestionIndex < state.questions.length) {
      return state.questions[state.currentQuestionIndex];
    }
    return null;
  };

  return (
    <QuizContext.Provider
      value={{
        state,
        startQuiz,
        selectAnswer,
        nextQuestion,
        resetQuiz,
        getCurrentQuestion,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
