import React, { useState } from 'react';
import { Wand2, Plus, Check } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { generateVocabulary } from '../services/geminiService';
import { VocabularyItem } from '../types';

const VocabularyGenerator: React.FC = () => {
  const { addVocabularyItems } = useAppContext();
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState(5);
  const [generatedWords, setGeneratedWords] = useState<VocabularyItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setIsLoading(true);
    setGeneratedWords([]);
    setAdded(false);
    const words = await generateVocabulary(topic, count);
    setGeneratedWords(words);
    setIsLoading(false);
  };

  const handleAddWords = () => {
    addVocabularyItems(generatedWords);
    setAdded(true);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Vocabulary Generator</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-4">Enter a topic, and our AI will generate relevant vocabulary for you to learn.</p>
        <form onSubmit={handleGenerate}>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Space Exploration, Marine Biology"
              className="flex-grow px-4 py-2 rounded-md bg-gray-50 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <div className="flex items-center gap-2">
              <label htmlFor="word-count" className="text-sm font-medium text-gray-600 dark:text-gray-300">Words:</label>
              <input
                id="word-count"
                type="number"
                min="3"
                max="20"
                value={count}
                onChange={(e) => setCount(parseInt(e.target.value))}
                className="w-20 px-3 py-2 rounded-md bg-gray-50 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600"
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center px-6 py-2 font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 dark:disabled:bg-gray-600"
              disabled={isLoading || !topic.trim()}
            >
              <Wand2 className="w-5 h-5 mr-2" />
              {isLoading ? 'Generating...' : 'Generate'}
            </button>
          </div>
        </form>
      </div>

      {isLoading && (
        <div className="text-center p-10">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">AI is working its magic...</p>
        </div>
      )}

      {generatedWords.length > 0 && (
        <div>
            <h3 className="text-2xl font-bold mb-4">Generated Words</h3>
            <div className="space-y-4">
                {generatedWords.map((item, index) => (
                    <div key={index} className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md">
                        <div className="flex items-center">
                            <h4 className="text-lg font-semibold text-primary-700 dark:text-primary-300">{item.word}</h4>
                            <p className="ml-3 text-gray-500 dark:text-gray-400">{item.pronunciation}</p>
                        </div>
                        <p className="text-gray-600 dark:text-gray-200 mt-1">{item.meaning}</p>
                        <p className="text-gray-500 dark:text-gray-400 mt-2 italic">"{item.example}"</p>
                    </div>
                ))}
            </div>
            <div className="mt-6 text-center">
                <button
                    onClick={handleAddWords}
                    disabled={added}
                    className="flex items-center justify-center mx-auto px-8 py-3 font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-400 dark:disabled:bg-green-800"
                >
                    {added ? <><Check className="w-5 h-5 mr-2" /> Added to Your List</> : <><Plus className="w-5 h-5 mr-2" /> Add All to My Vocabulary</>}
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default VocabularyGenerator;
