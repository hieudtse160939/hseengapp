import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Mic, MicOff, RefreshCw } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

// Simple string similarity function (Levenshtein distance)
const similarity = (s1: string, s2: string): number => {
  let longer = s1;
  let shorter = s2;
  if (s1.length < s2.length) {
    longer = s2;
    shorter = s1;
  }
  const longerLength = longer.length;
  if (longerLength === 0) {
    return 1.0;
  }
  return (longerLength - editDistance(longer, shorter)) / longerLength;
};

const editDistance = (s1: string, s2: string): number => {
  s1 = s1.toLowerCase();
  s2 = s2.toLowerCase();

  const costs = new Array();
  for (let i = 0; i <= s1.length; i++) {
    let lastValue = i;
    for (let j = 0; j <= s2.length; j++) {
      if (i === 0) {
        costs[j] = j;
      } else {
        if (j > 0) {
          let newValue = costs[j - 1];
          if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
          }
          costs[j - 1] = lastValue;
          lastValue = newValue;
        }
      }
    }
    if (i > 0) {
      costs[s2.length] = lastValue;
    }
  }
  return costs[s2.length];
};

const PronunciationPractice: React.FC = () => {
  const { stats, updateStats } = useAppContext();
  const { vocabulary } = stats;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [accuracy, setAccuracy] = useState<number | null>(null);
  
  const currentWord = vocabulary[currentIndex]?.word;
  
  const recognitionRef = React.useRef<any>(null);

  useEffect(() => {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        const recognition = recognitionRef.current;
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;
      }
  }, []);
  
  const handleResult = useCallback((event: any) => {
    const currentTranscript = event.results[0][0].transcript;
    setTranscript(currentTranscript);
    if (currentWord) {
      const acc = similarity(currentWord, currentTranscript);
      setAccuracy(acc);
      updateStats({ 
          pronunciationScores: {
              ...stats.pronunciationScores,
              [currentWord]: Math.max(stats.pronunciationScores[currentWord] || 0, acc)
          }
      });
    }
    setIsListening(false);
  }, [currentWord, stats.pronunciationScores, updateStats]);
  
  const handleError = useCallback((event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
  }, []);

  useEffect(() => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    recognition.addEventListener('result', handleResult);
    recognition.addEventListener('error', handleError);

    return () => {
      recognition.removeEventListener('result', handleResult);
      recognition.removeEventListener('error', handleError);
    };
  }, [handleResult, handleError]);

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

  const handleListen = () => {
    const recognition = recognitionRef.current;
    if (!recognition) {
        alert("Speech recognition is not supported in this browser.");
        return;
    }
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setAccuracy(null);
      recognition.start();
      setIsListening(true);
    }
  };
  
  const nextWord = () => {
      setTranscript('');
      setAccuracy(null);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % vocabulary.length);
  }

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">Pronunciation Practice</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Click the microphone and read the word aloud.</p>
      
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
        <p className="text-4xl font-bold mb-6 text-gray-700 dark:text-gray-200 min-h-[64px] flex items-center justify-center tracking-wider">{currentWord}</p>
        
        <button
          onClick={handleListen}
          className={`p-6 mb-6 rounded-full transition duration-300 ease-in-out transform hover:scale-110 ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-primary-500 text-white'}`}
          aria-label={isListening ? 'Stop listening' : 'Start listening'}
        >
          {isListening ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
        </button>
        
        <button
          onClick={nextWord}
          className="p-3 ml-4 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
          aria-label="Next word"
        >
          <RefreshCw className="w-6 h-6" />
        </button>

        {transcript && (
            <div className="mt-6 text-left">
                <h4 className="font-semibold text-gray-600 dark:text-gray-300">You said:</h4>
                <p className="p-3 bg-gray-100 dark:bg-gray-700 rounded-md mt-1 italic">"{transcript}"</p>
            </div>
        )}

        {accuracy !== null && (
            <div className="mt-6">
                <h4 className="font-semibold text-gray-600 dark:text-gray-300">Accuracy</h4>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mt-2">
                    <div
                        className={`h-4 rounded-full ${accuracy > 0.8 ? 'bg-green-500' : accuracy > 0.5 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${accuracy * 100}%`}}
                    ></div>
                </div>
                <p className="font-bold text-xl mt-2">{Math.round(accuracy * 100)}%</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default PronunciationPractice;
