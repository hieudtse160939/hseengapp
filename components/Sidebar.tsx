import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { BookOpen, Mic, Ear, Puzzle, BarChart3, Bot, Sun, Moon, ChevronLeft, ChevronRight, Wand2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface SidebarProps {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}

const navItems = [
  { to: '/vocabulary', icon: BookOpen, label: 'My Vocabulary' },
  { to: '/generator', icon: Wand2, label: 'Generator' },
  { to: '/pronunciation', icon: Mic, label: 'Pronunciation' },
  { to: '/listening', icon: Ear, label: 'Listening' },
  { to: '/quiz', icon: Puzzle, label: 'Quiz' },
  { to: '/stats', icon: BarChart3, label: 'Statistics' },
  { to: '/chatbot', icon: Bot, label: 'AI Chat' },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setOpen }) => {
  const { theme, toggleTheme } = useAppContext();
  const location = useLocation();

  useEffect(() => {
    if (window.innerWidth < 768 && isOpen) {
      setOpen(false);
    }
  }, [location.pathname, setOpen, isOpen]);


  const linkClasses = `flex items-center p-3 my-1 rounded-lg transition-colors duration-200 text-gray-600 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900`;
  const activeLinkClasses = `bg-primary-500 text-white dark:bg-primary-600 dark:text-white`;

  const sidebarClasses = `
    fixed md:relative inset-y-0 left-0 z-40 
    h-full bg-white dark:bg-gray-800 
    border-r border-gray-200 dark:border-gray-700 
    flex flex-col 
    transition-transform duration-300 ease-in-out
    ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64 md:translate-x-0 md:w-16'}
  `;

  return (
    <aside className={sidebarClasses}>
      <div className={`flex items-center border-b border-gray-200 dark:border-gray-700 h-[65px] px-4`}>
        {isOpen && <span className="text-xl font-bold text-primary-600 dark:text-primary-400">HSE English App</span>}
      </div>

      <nav className="flex-1 px-2 py-4">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}
            title={item.label}
          >
            <item.icon className="w-6 h-6" />
            {isOpen && <span className="ml-4 font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="px-2 py-4 border-t border-gray-200 dark:border-gray-700">
        <button onClick={toggleTheme} className={`${linkClasses} w-full`} title="Toggle Theme">
          {theme === 'light' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
          {isOpen && <span className="ml-4 font-medium">Toggle Theme</span>}
        </button>
        <button onClick={() => setOpen(!isOpen)} className={`${linkClasses} w-full hidden md:flex`} title={isOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}>
          {isOpen ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
          {isOpen && <span className="ml-4 font-medium">{isOpen ? 'Collapse' : 'Expand'}</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;