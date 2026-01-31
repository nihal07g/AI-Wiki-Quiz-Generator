
import React, { useState } from 'react';
import { generateQuiz } from '../api';
import { Loader2, ArrowRight } from 'lucide-react';
import QuizResult from '../components/QuizResult';

const QuizGenerator = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!url) return;

        setLoading(true);
        setError(null);
        setData(null);

        try {
            const result = await generateQuiz(url);
            setData(result);
        } catch (err) {
            setError(err.detail || "Failed to generate quiz. Please check the URL and try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <section className="bg-white rounded-xl shadow-sm border p-8 max-w-3xl mx-auto text-center space-y-6">
                <div className="space-y-2">
                    <h2 className="text-3xl font-extrabold text-gray-900">Turn Wikipedia into a Quiz</h2>
                    <p className="text-gray-500 text-lg">Paste an article URL below to generate questions instantly with AI.</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                    <input
                        type="url"
                        placeholder="https://en.wikipedia.org/wiki/..."
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                        required
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Generate'}
                    </button>
                </form>

                {error && (
                    <div className="p-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100">
                        {error}
                    </div>
                )}
            </section>

            {loading && (
                <div className="text-center py-12 space-y-4">
                    <Loader2 className="h-12 w-12 text-indigo-500 animate-spin mx-auto" />
                    <p className="text-gray-500 font-medium">Analyzing article & generating questions...</p>
                </div>
            )}

            {data && <QuizResult data={data} />}
        </div>
    );
};

export default QuizGenerator;
