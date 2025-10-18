import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { VocabularyItem } from '../types';

interface QuizQuestion {
    word: string;
    question: string;
    options: string[];
    answer: string;
}

const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
};

const generateQuizQuestions = (vocabulary: VocabularyItem[], count: number = 10): QuizQuestion[] => {
    if (vocabulary.length < 4) return [];

    const shuffledVocab = shuffleArray(vocabulary);
    const questions: QuizQuestion[] = [];
    const numQuestions = Math.min(count, shuffledVocab.length);

    for (let i = 0; i < numQuestions; i++) {
        const correctItem = shuffledVocab[i];
        
        const distractors = shuffleArray(vocabulary.filter(v => v.word !== correctItem.word))
            .slice(0, 3)
            .map(v => v.meaning);
        
        const options = shuffleArray([correctItem.meaning, ...distractors]);

        questions.push({
            word: correctItem.word,
            question: `What is the meaning of "${correctItem.word}"?`,
            options,
            answer: correctItem.meaning,
        });
    }

    return questions;
};

const Quiz: React.FC = () => {
    const { stats, addQuizResult } = useAppContext();
    const { vocabulary } = stats;

    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [isAnswered, setIsAnswered] = useState(false);

    useEffect(() => {
        setQuestions(generateQuizQuestions(vocabulary));
    }, [vocabulary]);

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion?.answer;
    
    if (vocabulary.length < 4) {
        return (
            <div className="text-center py-10 px-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200">Not Enough Vocabulary for a Quiz.</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2">
                    You need at least 4 words in your list to start a quiz.
                    Please <Link to="/vocabulary" className="text-primary-600 hover:underline">add more words</Link>.
                </p>
            </div>
        );
    }

    if (questions.length === 0 && vocabulary.length >= 4) {
        return <div>Loading quiz...</div>
    }

    const handleAnswer = (answer: string) => {
        if (isAnswered) return;
        setSelectedAnswer(answer);
        setIsAnswered(true);
        if (answer === currentQuestion.answer) {
            setScore(prev => prev + 1);
        }
    };

    const handleNext = () => {
        setIsAnswered(false);
        setSelectedAnswer(null);
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            setShowResult(true);
            addQuizResult({ score: score, total: questions.length });
        }
    };

    const restartQuiz = () => {
        setQuestions(generateQuizQuestions(vocabulary));
        setCurrentQuestionIndex(0);
        setScore(0);
        setShowResult(false);
        setIsAnswered(false);
        setSelectedAnswer(null);
    };

    if (showResult) {
        return (
            <div className="max-w-2xl mx-auto text-center bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">Your score: <span className="font-bold text-primary-600">{score} / {questions.length}</span></p>
                <button onClick={restartQuiz} className="px-6 py-3 font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700">
                    Try Again
                </button>
                <Link to="/vocabulary" className="block mt-4 text-primary-600 dark:text-primary-400 hover:underline">
                    Back to My Vocabulary
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
                <div className="mb-4 text-gray-500 dark:text-gray-400">
                    Question {currentQuestionIndex + 1} of {questions.length}
                </div>
                <h3 className="text-2xl font-semibold mb-6 min-h-[64px]">{currentQuestion.question}</h3>

                <div className="space-y-3">
                    {currentQuestion.options.map((option) => {
                        const isSelected = selectedAnswer === option;
                        let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-colors ";
                        if (isAnswered) {
                            if (option === currentQuestion.answer) {
                                buttonClass += "bg-green-100 dark:bg-green-900 border-green-500 text-green-800 dark:text-green-200";
                            } else if (isSelected) {
                                buttonClass += "bg-red-100 dark:bg-red-900 border-red-500 text-red-800 dark:text-red-200";
                            } else {
                                buttonClass += "border-gray-300 dark:border-gray-600";
                            }
                        } else {
                            buttonClass += isSelected ? "bg-primary-100 dark:bg-primary-900 border-primary-500" : "border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700";
                        }

                        return (
                            <button key={option} onClick={() => handleAnswer(option)} disabled={isAnswered} className={buttonClass}>
                                {option}
                            </button>
                        )
                    })}
                </div>

                {isAnswered && (
                    <div className="mt-6 text-center">
                        {isCorrect ? (
                            <div className="flex items-center justify-center text-green-500"><Check className="w-6 h-6 mr-2" /> Correct!</div>
                        ) : (
                            <div className="text-red-500">
                                <div className="flex items-center justify-center"><X className="w-6 h-6 mr-2" /> Incorrect.</div>
                                <p className="text-sm mt-1 text-gray-600 dark:text-gray-400">Correct answer: {currentQuestion.answer}</p>
                            </div>
                        )}
                        <button onClick={handleNext} className="mt-4 px-8 py-3 font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700">
                            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Quiz;
