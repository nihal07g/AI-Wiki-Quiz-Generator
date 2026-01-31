
import React, { useState } from 'react';
import { CheckCircle, XCircle, ChevronDown, ChevronUp, BookOpen, Lightbulb } from 'lucide-react';

const QuizResult = ({ data }) => {
    const [answers, setAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);

    const handleOptionSelect = (qIndex, option) => {
        if (showResults) return;
        setAnswers({ ...answers, [qIndex]: option });
    };

    const calculateScore = () => {
        let score = 0;
        data.quiz.forEach((q, idx) => {
            if (answers[idx] === q.answer) score++;
        });
        return score;
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Summary Section */}
            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white rounded-xl shadow-sm border p-6 space-y-4">
                    <div className="flex items-center gap-2 border-b pb-2">
                        <BookOpen className="text-indigo-600 h-5 w-5" />
                        <h3 className="text-xl font-bold text-gray-900">{data.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{data.summary}</p>

                    <div className="mt-4">
                        <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-2">Key Topics</h4>
                        <div className="flex flex-wrap gap-2">
                            {data.related_topics && data.related_topics.map((topic, i) => (
                                <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium border border-indigo-100">
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4 h-fit">
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-yellow-500" />
                        Key Entities
                    </h4>
                    <div className="space-y-3">
                        {Object.entries(data.key_entities || {}).map(([key, storedEntities]) => (
                            <div key={key}>
                                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">{key}</p>
                                <div className="flex flex-wrap gap-1">
                                    {storedEntities.slice(0, 3).map((e, i) => ( // Limit to 3 for space
                                        <span key={i} className="text-sm text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                                            {e}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quiz Section */}
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold text-gray-900">Quiz Time</h3>
                    {!showResults ? (
                        <button
                            onClick={() => setShowResults(true)}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                            disabled={Object.keys(answers).length < data.quiz.length}
                        >
                            Submit Answers
                        </button>
                    ) : (
                        <div className="bg-green-100 text-green-800 px-6 py-2 rounded-lg font-bold border border-green-200">
                            Score: {calculateScore()} / {data.quiz.length}
                        </div>
                    )}
                </div>

                <div className="grid gap-6">
                    {data.quiz.map((q, idx) => {
                        const isCorrect = answers[idx] === q.answer;
                        const isSelected = answers[idx];

                        return (
                            <div key={idx} className={`bg-white rounded-xl shadow-sm border p-6 transition-all ${showResults ? (isCorrect ? 'border-green-200 ring-1 ring-green-100' : 'border-red-200 ring-1 ring-red-100') : ''}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-lg font-medium text-gray-900">
                                        <span className="text-indigo-500 font-bold mr-2">{idx + 1}.</span>
                                        {q.question}
                                    </h4>
                                    <span className={`text-xs px-2 py-1 rounded uppercase font-bold ${q.difficulty === 'hard' ? 'bg-red-100 text-red-600' : q.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>
                                        {q.difficulty}
                                    </span>
                                </div>

                                <div className="grid md:grid-cols-2 gap-3">
                                    {q.options.map((opt, optIdx) => {
                                        let btnClass = "text-left p-3 rounded-lg border transition-all text-sm font-medium ";

                                        if (showResults) {
                                            if (opt === q.answer) btnClass += "bg-green-50 border-green-500 text-green-700 font-bold";
                                            else if (answers[idx] === opt && opt !== q.answer) btnClass += "bg-red-50 border-red-500 text-red-700 opacity-75";
                                            else btnClass += "bg-gray-50 border-gray-200 text-gray-400";
                                        } else {
                                            if (answers[idx] === opt) btnClass += "bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm";
                                            else btnClass += "bg-gray-50 border-gray-200 hover:bg-white hover:border-gray-300 text-gray-700";
                                        }

                                        return (
                                            <button
                                                key={optIdx}
                                                onClick={() => handleOptionSelect(idx, opt)}
                                                className={btnClass}
                                                disabled={showResults}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span>{String.fromCharCode(65 + optIdx)}. {opt}</span>
                                                    {showResults && opt === q.answer && <CheckCircle className="h-4 w-4 text-green-600" />}
                                                    {showResults && answers[idx] === opt && opt !== q.answer && <XCircle className="h-4 w-4 text-red-600" />}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>

                                {showResults && (
                                    <div className="mt-4 p-4 bg-blue-50 rounded-lg text-sm text-blue-800 border border-blue-100 flex gap-2">
                                        <div className="shrink-0 mt-0.5"><Lightbulb className="h-4 w-4" /></div>
                                        <div>
                                            <span className="font-bold block mb-1">Explanation:</span>
                                            {q.explanation}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default QuizResult;
