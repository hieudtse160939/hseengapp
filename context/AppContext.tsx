import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserStats, VocabularyItem } from '../types';
import { getStats, saveStats } from '../services/storageService';

type Theme = 'light' | 'dark';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  stats: UserStats;
  updateStats: (newStats: Partial<UserStats>) => void;
  addVocabularyItems: (items: VocabularyItem[]) => void;
  removeVocabularyItem: (word: string) => void;
  addQuizResult: (result: { score: number; total: number }) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    return savedTheme || 'light';
  });
  const [stats, setStats] = useState<UserStats>(getStats());

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);
  
  useEffect(() => {
    saveStats(stats);
  }, [stats]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const updateStats = (newStats: Partial<UserStats>) => {
    setStats(prevStats => ({
        ...prevStats,
        ...newStats,
        lastStudied: new Date().toISOString(),
    }));
  };

  const addVocabularyItems = (items: VocabularyItem[]) => {
    setStats(prevStats => {
      const newWords = items.filter(newItem => 
        !prevStats.vocabulary.some(existingItem => existingItem.word.toLowerCase() === newItem.word.toLowerCase())
      );
      if (newWords.length === 0) return prevStats; // No changes
      return {
        ...prevStats,
        vocabulary: [...prevStats.vocabulary, ...newWords],
        lastStudied: new Date().toISOString(),
      };
    });
  };

  const removeVocabularyItem = (wordToRemove: string) => {
    setStats(prevStats => ({
      ...prevStats,
      vocabulary: prevStats.vocabulary.filter(item => item.word !== wordToRemove),
      lastStudied: new Date().toISOString(),
    }));
  };
  
  const addQuizResult = (result: { score: number; total: number }) => {
    setStats(prevStats => ({
      ...prevStats,
      quizHistory: [...prevStats.quizHistory, { ...result, timestamp: new Date().toISOString() }],
      lastStudied: new Date().toISOString(),
    }));
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, stats, updateStats, addVocabularyItems, removeVocabularyItem, addQuizResult }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
};
