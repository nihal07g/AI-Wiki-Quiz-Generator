
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, History } from 'lucide-react';

const Header = () => {
    const location = useLocation();

    return (
        <header className="bg-white shadow-sm border-b sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center max-w-5xl">
                <div className="flex items-center space-x-2">
                    <BookOpen className="h-8 w-8 text-indigo-600" />
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-500">
                        WikiQuiz AI
                    </h1>
                </div>
                <nav className="flex space-x-6">
                    <Link
                        to="/"
                        className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${location.pathname === '/' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'}`}
                    >
                        <span>Generate Quiz</span>
                    </Link>
                    <Link
                        to="/history"
                        className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${location.pathname === '/history' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'}`}
                    >
                        <History className="h-4 w-4" />
                        <span>Past Quizzes</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
