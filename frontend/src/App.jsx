
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import QuizGenerator from './pages/QuizGenerator';
import History from './pages/History';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
                <Header />
                <main className="container mx-auto px-4 py-8 max-w-5xl">
                    <Routes>
                        <Route path="/" element={<QuizGenerator />} />
                        <Route path="/history" element={<History />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
