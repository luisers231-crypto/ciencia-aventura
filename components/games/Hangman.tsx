
import React, { useState, useEffect, useCallback } from 'react';

interface GameProps {
    onBack: () => void;
}

const words = ["CELULA", "FOTOSINTESIS", "ECOSISTEMA", "ADN", "EVOLUCION", "VERTEBRADO", "PLANETA", "GALAXIA"];
const ALPHABET = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split('');

const Hangman: React.FC<GameProps> = ({ onBack }) => {
    const [wordToGuess, setWordToGuess] = useState('');
    const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
    const [mistakes, setMistakes] = useState(0);

    const isWinner = wordToGuess && wordToGuess.split('').every(letter => guessedLetters.includes(letter));
    const isLoser = mistakes >= 7;

    const startNewGame = useCallback(() => {
        setWordToGuess(words[Math.floor(Math.random() * words.length)]);
        setGuessedLetters([]);
        setMistakes(0);
    }, []);
    
    useEffect(() => {
        startNewGame();
    }, [startNewGame]);

    const handleGuess = (letter: string) => {
        if (guessedLetters.includes(letter) || isWinner || isLoser) return;

        setGuessedLetters([...guessedLetters, letter]);
        if (!wordToGuess.includes(letter)) {
            setMistakes(mistakes + 1);
        }
    };
    
    const HangmanFigure = ({ mistakes }: { mistakes: number }) => (
        <svg viewBox="0 0 100 120" className="w-48 h-56 mx-auto">
            {/* Base */}
            {mistakes > 0 && <line x1="10" y1="110" x2="90" y2="110" stroke="white" strokeWidth="4" />}
            {/* Post */}
            {mistakes > 1 && <line x1="30" y1="110" x2="30" y2="10" stroke="white" strokeWidth="4" />}
            {/* Beam */}
            {mistakes > 2 && <line x1="30" y1="10" x2="70" y2="10" stroke="white" strokeWidth="4" />}
            {/* Rope */}
            {mistakes > 3 && <line x1="70" y1="10" x2="70" y2="30" stroke="white" strokeWidth="2" />}
            {/* Head */}
            {mistakes > 4 && <circle cx="70" cy="40" r="10" stroke="cyan" strokeWidth="3" fill="none" />}
            {/* Body */}
            {mistakes > 5 && <line x1="70" y1="50" x2="70" y2="80" stroke="cyan" strokeWidth="3" />}
            {/* Arms */}
            {mistakes > 6 && <>
                <line x1="70" y1="60" x2="55" y2="70" stroke="cyan" strokeWidth="3" />
                <line x1="70" y1="60" x2="85" y2="70" stroke="cyan" strokeWidth="3" />
            </>}
            {/* Legs */}
            {mistakes >= 7 && <>
                <line x1="70" y1="80" x2="55" y2="100" stroke="cyan" strokeWidth="3" />
                <line x1="70" y1="80" x2="85" y2="100" stroke="cyan" strokeWidth="3" />
            </>}
        </svg>
    );

    return (
        <div className="w-full max-w-2xl mx-auto p-4 bg-gray-800 rounded-lg border border-gray-700 animate-fadeIn text-center">
            <button onClick={onBack} className="mb-4 text-cyan-400 hover:text-cyan-200 text-left w-full">&larr; Volver a los juegos</button>
            <h1 className="text-3xl font-bold font-orbitron mb-4 text-cyan-400">El Ahorcado Científico</h1>

            <HangmanFigure mistakes={mistakes} />
            
            <div className="flex justify-center gap-2 md:gap-4 my-6 text-2xl md:text-4xl font-bold tracking-widest font-orbitron">
                {wordToGuess.split('').map((letter, index) => (
                    <span key={index} className="w-10 h-14 md:w-12 md:h-16 flex items-center justify-center border-b-4 border-gray-500">
                        {guessedLetters.includes(letter) ? letter : ''}
                    </span>
                ))}
            </div>

            {(isWinner || isLoser) ? (
                <div className="my-6">
                    <h2 className={`text-3xl font-bold ${isWinner ? 'text-green-400' : 'text-red-400'}`}>
                        {isWinner ? '¡Ganaste!' : '¡Perdiste!'}
                    </h2>
                    {!isWinner && <p className="text-lg mt-2">La palabra era: <span className="font-bold text-cyan-300">{wordToGuess}</span></p>}
                    <button onClick={startNewGame} className="mt-4 bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-cyan-700 transition-colors">Jugar de Nuevo</button>
                </div>
            ) : (
                <div className="flex flex-wrap justify-center gap-2">
                    {ALPHABET.map(letter => (
                        <button
                            key={letter}
                            onClick={() => handleGuess(letter)}
                            disabled={guessedLetters.includes(letter)}
                            className="w-10 h-10 md:w-12 md:h-12 bg-gray-700 rounded-md text-lg font-bold hover:bg-cyan-700 disabled:bg-gray-600 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
                        >
                            {letter}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Hangman;
