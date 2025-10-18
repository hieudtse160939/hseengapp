import React from 'react';
import { useAppContext } from '../context/AppContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BookOpen, Puzzle, Mic } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Statistics: React.FC = () => {
  const { stats } = useAppContext();

  const quizHistoryData = stats.quizHistory.map((quiz, index) => ({
    name: `Quiz ${index + 1}`,
    score: (quiz.score / quiz.total) * 100,
  }));

  const pronunciationScores = Object.values(stats.pronunciationScores);
  const avgPronunciation = pronunciationScores.length > 0 ? (pronunciationScores.reduce((a, b) => a + b, 0) / pronunciationScores.length) * 100 : 0;
  
  const pieData = [
      { name: 'Words in List', value: stats.vocabulary.length },
      { name: 'Quizzes Taken', value: stats.quizHistory.length },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 mr-4">
                <BookOpen className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Words in List</p>
                <p className="text-2xl font-bold">{stats.vocabulary.length}</p>
            </div>
        </div>
         <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 mr-4">
                <Puzzle className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Quizzes Completed</p>
                <p className="text-2xl font-bold">{stats.quizHistory.length}</p>
            </div>
        </div>
         <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
            <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 mr-4">
                <Mic className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Avg. Pronunciation</p>
                <p className="text-2xl font-bold">{avgPronunciation.toFixed(0)}%</p>
            </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Quiz Score History</h3>
            {quizHistoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={quizHistoryData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                    <XAxis dataKey="name" />
                    <YAxis unit="%" domain={[0, 100]}/>
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', border: 'none', color: '#fff' }}/>
                    <Legend />
                    <Line type="monotone" dataKey="score" stroke="#3b82f6" name="Score (%)" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
            ) : (
                <div className="flex items-center justify-center h-[300px] text-gray-500">No quiz data yet.</div>
            )}
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Activity Overview</h3>
             {stats.vocabulary.length > 0 || stats.quizHistory.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
               <PieChart>
                    <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent, value }) => value > 0 ? `${name} ${(percent * 100).toFixed(0)}%` : ''}
                    >
                        {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
               </PieChart>
            </ResponsiveContainer>
             ) : (
                 <div className="flex items-center justify-center h-[300px] text-gray-500">No activity data yet.</div>
             )}
        </div>
      </div>
    </div>
  );
};

export default Statistics;
