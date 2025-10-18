export interface VocabularyItem {
  word: string;
  meaning: string;
  pronunciation: string;
  example: string;
}

// FIX: Added missing types for lessons data to resolve import error.
export interface ListeningItem {
  id: string;
  sentence: string;
}

export type QuizQuestion =
  | {
      id: string;
      type: 'multiple-choice';
      question: string;
      options: string[];
      answer: string;
    }
  | {
      id: string;
      type: 'fill-in-the-blank';
      question: string;
      answer: string[];
    };
    
export interface Topic {
  id: string;
  title: string;
  description: string;
  icon: string;
  vocabulary: VocabularyItem[];
  listening: ListeningItem[];
  pronunciation: string[];
  quiz: QuizQuestion[];
}

export interface UserStats {
  vocabulary: VocabularyItem[];
  quizHistory: { score: number; total: number; timestamp: string }[];
  pronunciationScores: { [word: string]: number };
  totalStudyTime: number; // in seconds
  lastStudied: string;
}
