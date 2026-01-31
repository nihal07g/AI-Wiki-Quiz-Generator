
import React, { useEffect, useState } from 'react';
import { getHistory } from '../api';
import { Calendar, ChevronRight, Search, Loader2 } from 'lucide-react';
import Modal from '../components/Modal';
import QuizResult from '../components/QuizResult';

const History = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedQuiz, setSelectedQuiz] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const data = await getHistory();
            setQuizzes(data);
        } catch (error) {
            console.error("Failed to fetch history:", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredQuizzes = quizzes.filter(q =>
        q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.url.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between gap-4 items-center bg-white p-4 rounded-xl shadow-sm border">
                <h2 className="text-2xl font-bold text-gray-800">Quiz History</h2>

                <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search past quizzes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
                </div>
            ) : filteredQuizzes.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                    <p className="text-gray-500">No quizzes found because the history is empty.</p>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Title / URL</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Topics</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredQuizzes.map((quiz) => (
                                <tr key={quiz.id} className="hover:bg-gray-50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{quiz.title}</div>
                                        <div className="text-sm text-gray-500 truncate max-w-xs">{quiz.url}</div>
                                    </td>
                                    <td className="px-6 py-4 hidden sm:table-cell">
                                        <div className="flex flex-wrap gap-1">
                                            {quiz.related_topics && quiz.related_topics.slice(0, 2).map((t, i) => (
                                                <span key={i} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded border border-indigo-100">
                                                    {t}
                                                </span>
                                            ))}
                                            {quiz.related_topics && quiz.related_topics.length > 2 && (
                                                <span className="text-xs text-gray-400 px-1">+{quiz.related_topics.length - 2}</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => setSelectedQuiz(quiz)}
                                            className="text-indigo-600 hover:text-indigo-900 font-medium text-sm inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            Details <ChevronRight className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <Modal
                isOpen={!!selectedQuiz}
                onClose={() => setSelectedQuiz(null)}
                title={selectedQuiz?.title || "Quiz Details"}
            >
                {selectedQuiz && <QuizResult data={selectedQuiz} />}
            </Modal>
        </div>
    );
};

export default History;
