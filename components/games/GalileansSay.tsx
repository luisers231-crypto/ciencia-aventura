
import React, { useState, useEffect, useCallback } from 'react';
import { generateGalileanQuestions } from '../../services/geminiService';
import { GalileanQuestion, GalileanAnswer } from '../../types';

interface GameProps {
    onBack: () => void;
}

const GalileansSay: React.FC<GameProps> = ({ onBack }) => {
    const [questions, setQuestions] = useState<GalileanQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userInput, setUserInput] = useState('');
    const [revealedAnswers, setRevealedAnswers] = useState<boolean[]>([]);
    const [score, setScore] = useState(0);
    const [teamScore, setTeamScore] = useState(0);
    const [strikes, setStrikes] = useState(0);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchQuestions = async () => {
            setIsLoading(true);
            const data = await generateGalileanQuestions();
            if (data.length > 0) {
                setQuestions(data);
                setRevealedAnswers(new Array(data[0].answers.length).fill(false));
            } else {
                setMessage("No se pudieron cargar las preguntas. Inténtalo de nuevo.");
            }
            setIsLoading(false);
        };
        fetchQuestions();
    }, []);

    const currentQuestion = questions[currentQuestionIndex];

    const handleNextQuestion = useCallback(() => {
        if (currentQuestionIndex < questions.length - 1) {
            const nextIndex = currentQuestionIndex + 1;
            setCurrentQuestionIndex(nextIndex);
            setRevealedAnswers(new Array(questions[nextIndex].answers.length).fill(false));
            setTeamScore(teamScore + score);
            setScore(0);
            setStrikes(0);
            setMessage('');
        } else {
            setMessage("¡Fin del juego! Puntuación final: " + (teamScore + score));
        }
    }, [currentQuestionIndex, questions, score, teamScore]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || !currentQuestion) return;

        const formattedInput = userInput.trim().toLowerCase();
        const answerIndex = currentQuestion.answers.findIndex(
            (ans) => ans.answer.toLowerCase() === formattedInput && !revealedAnswers[currentQuestion.answers.indexOf(ans)]
        );

        if (answerIndex !== -1) {
            const newRevealedAnswers = [...revealedAnswers];
            newRevealedAnswers[answerIndex] = true;
            setRevealedAnswers(newRevealedAnswers);
            setScore(score + currentQuestion.answers[answerIndex].points);
            setMessage('¡Correcto!');
            
            if (newRevealedAnswers.every(v => v)) {
                setTimeout(() => {
                    setMessage("¡Panel completo!");
                    setTimeout(handleNextQuestion, 2000);
                }, 1000);
            }

        } else {
            setStrikes(strikes + 1);
            setMessage('¡Incorrecto!');
            if (strikes + 1 >= 3) {
                 setTimeout(() => {
                    setMessage("¡3 strikes! Pasando a la siguiente pregunta.");
                    setTimeout(handleNextQuestion, 2000);
                }, 1000);
            }
        }
        setUserInput('');
        setTimeout(() => setMessage(''), 1500);
    };

    if (isLoading) {
        return (
             <div className="text-center">
                <h2 className="text-2xl font-orbitron mb-4 text-cyan-300">Cargando 100 Galileanos Dicen...</h2>
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto"></div>
            </div>
        );
    }
    
    if (!currentQuestion) {
        return (
             <div className="text-center">
                <h2 className="text-2xl font-orbitron mb-4 text-red-400">Error</h2>
                <p className="text-lg mb-4">{message || "No hay preguntas disponibles."}</p>
                <button onClick={onBack} className="bg-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-700 transition-colors">Volver</button>
            </div>
        )
    }

    return (
        <div className="w-full max-w-4xl mx-auto p-4 bg-gray-800 rounded-lg border border-gray-700 animate-fadeIn">
            <button onClick={onBack} className="mb-4 text-cyan-400 hover:text-cyan-200">&larr; Volver a los juegos</button>
            <h1 className="text-3xl font-bold font-orbitron text-center mb-4 text-cyan-400">100 Galileanos Dicen</h1>
            
            <div className="bg-gray-900 p-4 rounded-lg mb-4 text-center">
                <p className="text-xl">{currentQuestion.question}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
                {currentQuestion.answers.map((ans, index) => (
                    <div key={index} className={`flex justify-between items-center p-3 rounded-lg border-2 transition-all duration-500 ${revealedAnswers[index] ? 'bg-yellow-500 border-yellow-300 text-black' : 'bg-blue-900 border-blue-700'}`}>
                        {revealedAnswers[index] ? (
                            <>
                                <span className="font-semibold">{ans.answer}</span>
                                <span className="font-bold">{ans.points}</span>
                            </>
                        ) : (
                            <span className="text-gray-400">{index + 1}. ?</span>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex justify-between items-center mb-4">
                <div className="text-lg font-semibold">Puntuación Ronda: <span className="text-green-400 font-orbitron">{score}</span></div>
                <div className="flex space-x-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className={`w-8 h-8 rounded-full border-2 ${i < strikes ? 'bg-red-500 border-red-300' : 'bg-gray-600 border-gray-400'}`}></div>
                    ))}
                </div>
                <div className="text-lg font-semibold">Total: <span className="text-yellow-400 font-orbitron">{teamScore}</span></div>
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Escribe tu respuesta..."
                    className="flex-grow p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <button type="submit" className="bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-700 transition-colors">Enviar</button>
            </form>
            {message && <p className="text-center mt-4 text-lg font-semibold animate-pulse">{message}</p>}
        </div>
    );
};

export default GalileansSay;
