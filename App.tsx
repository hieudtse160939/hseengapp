import React, { useState, useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MyVocabulary from './pages/Vocabulary';
import VocabularyGenerator from './pages/VocabularyGenerator';
import ListeningPractice from './pages/ListeningPractice';
import PronunciationPractice from './pages/PronunciationPractice';
import Quiz from './pages/Quiz';
import Statistics from './pages/Statistics';
import Chatbot from './pages/Chatbot';
import { AppContextProvider } from './context/AppContext';
import { BookOpen, Mic, Ear, Puzzle, BarChart3, Bot, Home, Wand2, Menu } from 'lucide-react';

const pageTitles: { [key: string]: string } = {
  '/': 'My Vocabulary',
  '/vocabulary': 'My Vocabulary',
  '/generator': 'Vocabulary Generator',
  '/listening': 'Listening Practice',
  '/pronunciation': 'Pronunciation Practice',
  '/quiz': 'Quiz',
  '/stats': 'My Statistics',
  '/chatbot': 'AI Conversation Practice'
};

const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const location = useLocation();
  const basepath = '/' + (location.pathname.split('/')[1] || '');
  let title = pageTitles[location.pathname] || pageTitles[basepath] || 'HSE English App';
  
  // Default to My Vocabulary for root
  if (location.pathname === '/') {
    title = 'My Vocabulary';
  }


  const getIcon = () => {
    switch (location.pathname) {
      case '/': return <BookOpen className="w-6 h-6 mr-2" />;
      case '/vocabulary': return <BookOpen className="w-6 h-6 mr-2" />;
      case '/generator': return <Wand2 className="w-6 h-6 mr-2" />;
      case '/listening': return <Ear className="w-6 h-6 mr-2" />;
      case '/pronunciation': return <Mic className="w-6 h-6 mr-2" />;
      case '/quiz': return <Puzzle className="w-6 h-6 mr-2" />;
      case '/stats': return <BarChart3 className="w-6 h-6 mr-2" />;
      case '/chatbot': return <Bot className="w-6 h-6 mr-2" />;
      default: return <Home className="w-6 h-6 mr-2" />;
    }
  }

  return (
    <header className="p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center shadow-sm sticky top-0 z-10">
      <button 
        onClick={onMenuClick} 
        className="md:hidden mr-3 p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6" />
      </button>
      <h1 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white flex items-center">
        {getIcon()}
        {title}
      </h1>
    </header>
  );
};


const App = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  return (
    <AppContextProvider>
      <HashRouter>
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
          <Sidebar isOpen={isSidebarOpen} setOpen={setSidebarOpen} />
          
          {isSidebarOpen && (
            <div 
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-30 md:hidden"
              aria-hidden="true"
            ></div>
          )}

          <div className={`flex-1 flex flex-col transition-all duration-300 md:${isSidebarOpen ? 'ml-64' : 'ml-16'}`}>
            <Header onMenuClick={() => setSidebarOpen(!isSidebarOpen)} />
            <main className="flex-1 p-4 md:p-6 overflow-y-auto">
              <Routes>
                <Route path="/" element={<MyVocabulary />} />
                <Route path="/vocabulary" element={<MyVocabulary />} />
                <Route path="/generator" element={<VocabularyGenerator />} />
                <Route path="/listening" element={<ListeningPractice />} />
                <Route path="/pronunciation" element={<PronunciationPractice />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/stats" element={<Statistics />} />
                <Route path="/chatbot" element={<Chatbot />} />
              </Routes>
            </main>
          </div>
        </div>
      </HashRouter>
    </AppContextProvider>
  );
};

export default App;