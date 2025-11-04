
import React, { useState, useEffect } from 'react';
import { generateQuizQuestions } from '../../services/geminiService';
import { QuizQuestion } from '../../types';

const Activities: React.FC = () => {
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [score, setScore] = useState(0);
    const [quizFinished, setQuizFinished] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchQuestions = async () => {
            setIsLoading(true);
            const data = await generateQuizQuestions();
            setQuestions(data);
            setIsLoading(false);
        };
        fetchQuestions();
    }, []);

    const handleAnswerSubmit = () => {
        if (selectedAnswer === null) return;
        
        const correct = selectedAnswer === questions[currentQuestionIndex].correctAnswer;
        setIsCorrect(correct);
        if (correct) {
            setScore(score + 1);
        }

        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(currentQuestionIndex + 1);
                setSelectedAnswer(null);
                setIsCorrect(null);
            } else {
                setQuizFinished(true);
            }
        }, 1500);
    };
    
    const resetQuiz = () => {
        setQuestions([]);
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setScore(0);
        setQuizFinished(false);
        const fetchQuestions = async () => {
            setIsLoading(true);
            const data = await generateQuizQuestions();
            setQuestions(data);
            setIsLoading(false);
        };
        fetchQuestions();
    }
    
    if (isLoading) {
        return <div className="text-center p-10"><h2 className="text-2xl font-orbitron text-cyan-300">Cargando actividades...</h2></div>;
    }

    if (quizFinished) {
        return (
            <div className="bg-gray-800 bg-opacity-50 p-6 md:p-10 rounded-lg border border-gray-700 text-center animate-fadeIn">
                <h1 className="text-3xl font-bold font-orbitron mb-4 text-cyan-400">¡Quiz Completado!</h1>
                <p className="text-xl mb-6">Tu puntuación final es:</p>
                <p className="text-6xl font-bold font-orbitron text-green-400 mb-8">{score} / {questions.length}</p>
                <button onClick={resetQuiz} className="bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-cyan-700 transition-colors">
                    Intentar de Nuevo
                </button>
            </div>
        );
    }
    
    if (questions.length === 0) {
        return <div className="text-center p-10"><h2 className="text-2xl font-orbitron text-red-400">No se pudieron cargar las preguntas.</h2></div>;
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className="bg-gray-800 bg-opacity-50 p-6 md:p-10 rounded-lg border border-gray-700 shadow-2xl shadow-cyan-500/10 animate-fadeIn">
            <h1 className="text-3xl font-bold font-orbitron mb-2 text-cyan-400">Zona de Actividades</h1>
            <p className="text-lg text-gray-400 mb-6">Pregunta {currentQuestionIndex + 1} de {questions.length}</p>

            <div className="bg-gray-900 p-6 rounded-lg mb-6">
                <h2 className="text-2xl font-semibold">{currentQuestion.question}</h2>
            </div>
            
            <div className="space-y-4 mb-6">
                {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswer === option;
                    let buttonClass = 'bg-gray-700 hover:bg-gray-600';
                    if (isCorrect !== null && isSelected) {
                        buttonClass = isCorrect ? 'bg-green-600' : 'bg-red-600';
                    } else if(isCorrect !== null && option === currentQuestion.correctAnswer) {
                        buttonClass = 'bg-green-600';
                    }

                    return (
                        <button
                            key={index}
                            onClick={() => setSelectedAnswer(option)}
                            disabled={isCorrect !== null}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${isSelected ? 'border-cyan-400' : 'border-transparent'} ${buttonClass}`}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>

            <button
                onClick={handleAnswerSubmit}
                disabled={selectedAnswer === null || isCorrect !== null}
                className="w-full bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-700 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
                {isCorrect !== null ? (isCorrect ? '¡Correcto!' : 'Incorrecto') : 'Confirmar Respuesta'}
            </button>
        </div>
    );
};

export default Activities;
