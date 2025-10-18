import React, { useState } from 'react';
import { Volume2, Trash2, PlusCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { VocabularyItem } from '../types';
import { getIPAPronunciation } from '../services/geminiService';

const MyVocabulary: React.FC = () => {
  const { stats, addVocabularyItems, removeVocabularyItem } = useAppContext();
  const [newWord, setNewWord] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddWord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newWord.trim() && newMeaning.trim() && !isAdding) {
      setIsAdding(true);
      try {
        const trimmedWord = newWord.trim();
        const pronunciation = await getIPAPronunciation(trimmedWord);
        const newItem: VocabularyItem = {
            word: trimmedWord,
            meaning: newMeaning.trim(),
            pronunciation: pronunciation,
            example: '',
        };
        addVocabularyItems([newItem]);
        setNewWord('');
        setNewMeaning('');
      } catch (error) {
          console.error("Failed to add word with IPA:", error);
          // Optionally, add the word without IPA as a fallback
          const newItem: VocabularyItem = {
            word: newWord.trim(),
            meaning: newMeaning.trim(),
            pronunciation: '',
            example: '',
          };
          addVocabularyItems([newItem]);
          setNewWord('');
          setNewMeaning('');
      } finally {
        setIsAdding(false);
      }
    }
  };

  const handlePronounce = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Add New Word</h2>
        <form onSubmit={handleAddWord} className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            placeholder="Enter a new word"
            className="flex-grow px-4 py-2 rounded-md bg-gray-50 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="text"
            value={newMeaning}
            onChange={(e) => setNewMeaning(e.target.value)}
            placeholder="Enter the meaning (Vietnamese)"
            className="flex-grow px-4 py-2 rounded-md bg-gray-50 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            type="submit"
            className="flex items-center justify-center px-6 py-2 font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 dark:disabled:bg-gray-600 transition-colors"
            disabled={!newWord.trim() || !newMeaning.trim() || isAdding}
          >
            {isAdding ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Adding...
                </>
            ) : (
                <>
                    <PlusCircle className="w-5 h-5 mr-2" />
                    Add
                </>
            )}
          </button>
        </form>
      </div>

      <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">My Vocabulary List</h2>
      <div className="space-y-4">
        {stats.vocabulary.length > 0 ? (
          stats.vocabulary.map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md flex items-center justify-between">
              <div>
                <div className="flex items-center">
                  <h3 className="text-xl font-semibold text-primary-700 dark:text-primary-300">{item.word}</h3>
                  {item.pronunciation && <p className="ml-3 text-gray-500 dark:text-gray-400">{item.pronunciation}</p>}
                </div>
                <p className="text-gray-600 dark:text-gray-200 mt-1">{item.meaning}</p>
                {item.example && <p className="text-gray-500 dark:text-gray-400 mt-2 italic">"{item.example}"</p>}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePronounce(item.word)}
                  className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800 transition"
                  aria-label={`Pronounce ${item.word}`}
                >
                  <Volume2 className="w-6 h-6" />
                </button>
                <button
                  onClick={() => removeVocabularyItem(item.word)}
                  className="p-3 rounded-full bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-800 transition"
                  aria-label={`Delete ${item.word}`}
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 px-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200">Your vocabulary list is empty.</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Add some words above or use the Vocabulary Generator to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyVocabulary;