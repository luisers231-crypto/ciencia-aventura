
import React, { useState } from 'react';
import GalileansSay from '../games/GalileansSay';
import TicTacToe from '../games/TicTacToe';
import Hangman from '../games/Hangman';

type Game = 'galileans' | 'tictactoe' | 'hangman' | null;

const GameCard: React.FC<{ title: string, description: string, onClick: () => void }> = ({ title, description, onClick }) => (
    <div
        className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer flex flex-col"
        onClick={onClick}
    >
        <h3 className="text-xl font-bold font-orbitron text-cyan-400 mb-2">{title}</h3>
        <p className="text-gray-400 flex-grow">{description}</p>
        <button className="mt-4 bg-cyan-600 text-white font-semibold py-2 px-4 rounded-lg self-start hover:bg-cyan-700 transition-colors">
            Jugar
        </button>
    </div>
);

const Games: React.FC = () => {
    const [activeGame, setActiveGame] = useState<Game>(null);

    const renderGame = () => {
        switch (activeGame) {
            case 'galileans':
                return <GalileansSay onBack={() => setActiveGame(null)} />;
            case 'tictactoe':
                return <TicTacToe onBack={() => setActiveGame(null)} />;
            case 'hangman':
                return <Hangman onBack={() => setActiveGame(null)} />;
            default:
                return (
                    <div className="animate-fadeIn">
                        <h1 className="text-3xl md:text-4xl font-bold font-orbitron mb-8 text-cyan-400 text-center">Zona de Juegos Interactivos</h1>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <GameCard
                                title="100 Galileanos Dicen"
                                description="Adivina las respuestas más populares a preguntas de ciencia en este divertido juego."
                                onClick={() => setActiveGame('galileans')}
                            />
                            <GameCard
                                title="Tres en Raya Científico"
                                description="Una versión educativa del clásico juego. Responde correctamente para ganar la casilla."
                                onClick={() => setActiveGame('tictactoe')}
                            />
                            <GameCard
                                title="El Ahorcado Interactivo"
                                description="Descubre la palabra secreta relacionada con la biología antes de que sea tarde."
                                onClick={() => setActiveGame('hangman')}
                            />
                        </div>
                    </div>
                );
        }
    };

    return <div className="w-full">{renderGame()}</div>;
};

export default Games;
