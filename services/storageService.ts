import { UserStats } from '../types';

const STATS_KEY = 'english-learning-stats';

const initialStats: UserStats = {
  vocabulary: [],
  quizHistory: [],
  pronunciationScores: {},
  totalStudyTime: 0,
  lastStudied: new Date().toISOString(),
};

export const getStats = (): UserStats => {
  try {
    const statsJson = localStorage.getItem(STATS_KEY);
    if (statsJson) {
      return JSON.parse(statsJson);
    }
  } catch (error) {
    console.error('Failed to parse stats from localStorage', error);
  }
  return initialStats;
};

export const saveStats = (stats: UserStats) => {
  try {
    const statsJson = JSON.stringify(stats);
    localStorage.setItem(STATS_KEY, statsJson);
  } catch (error) {
    console.error('Failed to save stats to localStorage', error);
  }
};
