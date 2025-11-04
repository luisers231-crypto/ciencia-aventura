
import React, { useState, useEffect } from 'react';

interface GameProps {
    onBack: () => void;
}
type Player = 'X' | 'O';

const questions = [
    { q: 'El sol es una estrella.', a: true },
    { q: 'Los humanos tienen 3 pulmones.', a: false },
    { q: 'El agua está compuesta por H2O.', a: true },
    { q: 'Las plantas realizan la fotosíntesis para alimentarse.', a: true },
    { q: 'La luna tiene luz propia.', a: false },
    { q: 'Los anfibios pueden vivir tanto en agua como en tierra.', a: true },
    { q: 'El esqueleto humano tiene más de 500 huesos.', a: false },
    { q: 'El sonido viaja más rápido que la luz.', a: false },
    { q: 'Los insectos tienen 8 patas.', a: false },
    { q: 'La Tierra es el cuarto planeta desde el Sol.', a: false },
];

const TicTacToe: React.FC<GameProps> = ({ onBack }) => {
    const [board, setBoard] = useState<(Player | null)[]>(Array(9).fill(null));
    const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
    const [winner, setWinner] = useState<Player | 'Empate' | null>(null);
    const [showQuestionModal, setShowQuestionModal] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(questions[0]);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const checkWinner = (currentBoard: (Player | null)[]) => {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        for (let line of lines) {
            const [a, b, c] = line;
            if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
                return currentBoard[a];
            }
        }
        if (currentBoard.every(cell => cell !== null)) {
            return 'Empate';
        }
        return null;
    };

    const handleCellClick = (index: number) => {
        if (board[index] || winner) return;
        setSelectedIndex(index);
        setCurrentQuestion(questions[Math.floor(Math.random() * questions.length)]);
        setShowQuestionModal(true);
    };

    const handleAnswer = (answer: boolean) => {
        setShowQuestionModal(false);
        if (answer === currentQuestion.a) {
            const newBoard = [...board];
            if (selectedIndex !== null) {
                newBoard[selectedIndex] = currentPlayer;
                setBoard(newBoard);
                const gameWinner = checkWinner(newBoard);
                if (gameWinner) {
                    setWinner(gameWinner);
                } else {
                    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
                }
            }
        } else {
            alert("Respuesta incorrecta. Turno perdido.");
            setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
        }
        setSelectedIndex(null);
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setCurrentPlayer('X');
        setWinner(null);
    };

    return (
        <div className="w-full max-w-md mx-auto p-4 bg-gray-800 rounded-lg border border-gray-700 animate-fadeIn text-center">
            <button onClick={onBack} className="mb-4 text-cyan-400 hover:text-cyan-200 text-left w-full">&larr; Volver a los juegos</button>
            <h1 className="text-3xl font-bold font-orbitron mb-4 text-cyan-400">Tres en Raya Científico</h1>
            
            {!winner && <p className="text-lg mb-4">Turno del jugador: <span className={`font-bold ${currentPlayer === 'X' ? 'text-green-400' : 'text-yellow-400'}`}>{currentPlayer}</span></p>}
            
            <div className="grid grid-cols-3 gap-2 mx-auto w-64 h-64 md:w-80 md:h-80">
                {board.map((cell, index) => (
                    <button key={index} onClick={() => handleCellClick(index)} className="bg-gray-700 rounded-lg text-5xl font-bold flex items-center justify-center hover:bg-gray-600 transition-colors disabled:cursor-not-allowed" disabled={!!cell || !!winner}>
                         <span className={cell === 'X' ? 'text-green-400' : 'text-yellow-400'}>{cell}</span>
                    </button>
                ))}
            </div>

            {winner && (
                <div className="mt-6">
                    <h2 className="text-2xl font-bold font-orbitron text-cyan-300">
                        {winner === 'Empate' ? '¡Es un empate!' : `¡El jugador ${winner} ha ganado!`}
                    </h2>
                    <button onClick={resetGame} className="mt-4 bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-cyan-700 transition-colors">
                        Jugar de Nuevo
                    </button>
                </div>
            )}

            {showQuestionModal && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
                    <div className="bg-gray-800 p-8 rounded-lg shadow-2xl max-w-sm w-full text-center border-2 border-cyan-500">
                        <h3 className="text-xl font-semibold mb-4 text-cyan-300">Pregunta Científica</h3>
                        <p className="text-lg mb-6">{currentQuestion.q}</p>
                        <div className="flex justify-around">
                            <button onClick={() => handleAnswer(true)} className="bg-green-600 text-white font-bold py-2 px-8 rounded-lg hover:bg-green-700">Verdadero</button>
                            <button onClick={() => handleAnswer(false)} className="bg-red-600 text-white font-bold py-2 px-8 rounded-lg hover:bg-red-700">Falso</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TicTacToe;
