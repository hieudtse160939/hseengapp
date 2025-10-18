import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Volume2, ArrowLeft, CheckCircle, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ListeningPractice: React.FC = () => {
  const { stats } = useAppContext();
  const { vocabulary } = stats;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [score, setScore] = useState(0);

  const currentWord = vocabulary[currentIndex]?.word;

  useEffect(() => {
    if (currentWord) {
      handlePronounce(currentWord);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, vocabulary]);

  if (vocabulary.length === 0) {
    return (
        <div className="text-center py-10 px-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200">No vocabulary to practice.</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
                Please <Link to="/vocabulary" className="text-primary-600 hover:underline">add some words</Link> to your list first.
            </p>
        </div>
    );
  }
  
  const handlePronounce = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    speechSynthesis.speak(utterance);
  };
  
  const checkAnswer = () => {
    const isCorrect = inputValue.trim().toLowerCase() === currentWord.toLowerCase();
    if(isCorrect) {
        setFeedback('correct');
        setScore(prev => prev + 1);
    } else {
        setFeedback('incorrect');
    }

    setTimeout(() => {
        setFeedback(null);
        setInputValue('');
        if (currentIndex < vocabulary.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            alert(`Practice complete! Your score: ${score + (isCorrect ? 1 : 0)}/${vocabulary.length}`);
            setCurrentIndex(0);
            setScore(0);
        }
    }, 1500);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if(inputValue.trim()) {
        checkAnswer();
      }
  };

  const goToNext = () => {
    if (currentIndex < vocabulary.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const goToPrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">Listening Practice</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Listen to the word and type what you hear.</p>
      
      <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-lg shadow-lg">
        <button
          onClick={() => handlePronounce(currentWord)}
          className="p-4 mb-6 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 hover:bg-primary-200 dark:hover:bg-primary-800 transition"
          aria-label="Listen to word"
        >
          <Volume2 className="w-8 h-8" />
        </button>
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full px-4 py-3 text-lg border-2 rounded-md bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Type the word..."
                disabled={feedback !== null}
            />
            <button
                type="submit"
                className="w-full mt-4 px-6 py-3 text-lg font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 dark:disabled:bg-gray-600"
                disabled={feedback !== null || !inputValue.trim()}
            >
                Check
            </button>
        </form>

        {feedback === 'correct' && (
            <div className="mt-4 flex items-center justify-center text-green-500">
                <CheckCircle className="w-6 h-6 mr-2" />
                <span className="font-semibold">Correct!</span>
            </div>
        )}
        {feedback === 'incorrect' && (
            <div className="mt-4 flex flex-col items-center justify-center text-red-500">
                <div className="flex items-center">
                    <XCircle className="w-6 h-6 mr-2" />
                    <span className="font-semibold">Not quite.</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Correct answer: <span className="font-bold">{currentWord}</span></p>
            </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button 
          onClick={goToPrev} 
          disabled={currentIndex === 0} 
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          <ChevronLeft className="w-5 h-5"/>
          <span className="hidden sm:inline">Prev</span>
        </button>
        <div className="text-gray-600 dark:text-gray-400 font-medium">
          Word {currentIndex + 1} of {vocabulary.length}
        </div>
        <button 
          onClick={goToNext} 
          disabled={currentIndex === vocabulary.length - 1} 
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-5 h-5"/>
        </button>
      </div>
    </div>
  );
};

export default ListeningPractice;