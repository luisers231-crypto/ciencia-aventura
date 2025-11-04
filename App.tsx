
import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/pages/Home';
import Learn from './components/pages/Learn';
import Games from './components/pages/Games';
import Activities from './components/pages/Activities';
import Subscribe from './components/pages/Subscribe';
import { Page } from './types';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('Home');

    const navigateTo = useCallback((page: Page) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    }, []);

    const renderPage = () => {
        switch (currentPage) {
            case 'Home':
                return <Home navigateTo={navigateTo} />;
            case 'Learn':
                return <Learn />;
            case 'Games':
                return <Games />;
            case 'Activities':
                return <Activities />;
            case 'Subscribe':
                return <Subscribe />;
            default:
                return <Home navigateTo={navigateTo} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col">
            <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-0" style={{ backgroundImage: 'radial-gradient(#0f3a66 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="relative z-10 flex flex-col flex-grow">
                <Navbar navigateTo={navigateTo} currentPage={currentPage} />
                <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {renderPage()}
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default App;
