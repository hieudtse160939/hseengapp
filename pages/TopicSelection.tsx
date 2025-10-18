
import React from 'react';
import { Link } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { BookOpen, Mic, Ear, Puzzle } from 'lucide-react';

const TopicSelection: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((topic) => (
          <div key={topic.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-lg">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <span className="text-4xl mr-4">{topic.icon}</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">{topic.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400">{topic.description}</p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <Link to={`/vocabulary/${topic.id}`} className="flex items-center p-2 rounded-md bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800">
                  <BookOpen className="w-4 h-4 mr-2" /> Vocabulary
                </Link>
                <Link to={`/listening/${topic.id}`} className="flex items-center p-2 rounded-md bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800">
                  <Ear className="w-4 h-4 mr-2" /> Listening
                </Link>
                <Link to={`/pronunciation/${topic.id}`} className="flex items-center p-2 rounded-md bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-800">
                  <Mic className="w-4 h-4 mr-2" /> Pronunciation
                </Link>
                <Link to={`/quiz/${topic.id}`} className="flex items-center p-2 rounded-md bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-800">
                  <Puzzle className="w-4 h-4 mr-2" /> Quiz
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopicSelection;
