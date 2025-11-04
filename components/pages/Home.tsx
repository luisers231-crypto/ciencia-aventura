import React from 'react';
import { Page } from '../../types';

interface HomeProps {
    navigateTo: (page: Page) => void;
}

// FIX: Replaced JSX.Element with React.ReactNode to resolve type error.
const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string, page: Page, navigateTo: (page: Page) => void }> = ({ icon, title, description, page, navigateTo }) => (
    <div className="bg-gray-800 bg-opacity-60 p-6 rounded-lg border border-gray-700 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer" onClick={() => navigateTo(page)}>
        <div className="flex justify-center items-center mb-4 w-12 h-12 rounded-full bg-gray-700 text-cyan-400">
            {icon}
        </div>
        <h3 className="mb-2 text-xl font-bold font-orbitron text-white">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </div>
);


const Home: React.FC<HomeProps> = ({ navigateTo }) => {
    return (
        <div className="space-y-16 animate-fadeIn">
            {/* Hero Section */}
            <section className="text-center py-20">
                <h1 className="text-4xl md:text-6xl font-bold font-orbitron tracking-tighter mb-4 text-shadow-cyan">
                    Bienvenido a <span className="text-cyan-400">Ciencia-Aventura</span>
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
                    Tu portal al increíble universo de las Ciencias Naturales. Aprende, juega y explora los misterios de la vida y el cosmos de una forma interactiva y futurista.
                </p>
                <div className="space-x-4">
                    <button onClick={() => navigateTo('Learn')} className="bg-cyan-500 text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform transform hover:scale-105 shadow-lg shadow-cyan-500/20">
                        ¡Empieza a Aprender!
                    </button>
                    <button onClick={() => navigateTo('Games')} className="bg-gray-700 text-gray-200 font-bold py-3 px-8 rounded-full hover:bg-gray-600 transition-transform transform hover:scale-105">
                        Ir a los Juegos
                    </button>
                </div>
            </section>
            
            {/* Features Section */}
            <section>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                   <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" /></svg>}
                        title="Aprende"
                        description="Artículos, videos e infografías sobre los seres vivos, ecosistemas y más."
                        page="Learn"
                        navigateTo={navigateTo}
                    />
                    <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                        title="Juegos Interactivos"
                        description="Pon a prueba tu conocimiento con juegos como '100 Galileanos Dicen' y más."
                        page="Games"
                        navigateTo={navigateTo}
                    />
                     <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>}
                        title="Actividades"
                        description="Ejercicios prácticos para reforzar lo que has aprendido sobre la ciencia."
                        page="Activities"
                        navigateTo={navigateTo}
                    />
                    <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.197-5.939" /></svg>}
                        title="Comunidad"
                        description="Suscríbete para recibir noticias, materiales y ser parte de nuestra comunidad."
                        page="Subscribe"
                        navigateTo={navigateTo}
                    />
                </div>
            </section>
        </div>
    );
};

export default Home;