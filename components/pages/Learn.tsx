
import React, { useState, useEffect } from 'react';
import { generateArticle } from '../../services/geminiService';
import ReactMarkdown from 'react-markdown';

const Learn: React.FC = () => {
    const [articleContent, setArticleContent] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchArticle = async () => {
            setIsLoading(true);
            const content = await generateArticle("Los seres vivos");
            setArticleContent(content);
            setIsLoading(false);
        };
        fetchArticle();
    }, []);

    const SkeletonLoader = () => (
        <div className="space-y-8 animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-3/4"></div>
            <div className="space-y-4">
                <div className="h-4 bg-gray-700 rounded"></div>
                <div className="h-4 bg-gray-700 rounded w-5/6"></div>
                <div className="h-4 bg-gray-700 rounded w-4/6"></div>
            </div>
            <div className="h-6 bg-gray-700 rounded w-1/2 mt-8"></div>
            <div className="space-y-4">
                <div className="h-4 bg-gray-700 rounded"></div>
                <div className="h-4 bg-gray-700 rounded w-5/6"></div>
            </div>
        </div>
    );

    return (
        <div className="bg-gray-800 bg-opacity-50 p-6 md:p-10 rounded-lg border border-gray-700 shadow-2xl shadow-cyan-500/10">
            <h1 className="text-3xl md:text-4xl font-bold font-orbitron mb-6 text-cyan-400">Aprende: Los Seres Vivos</h1>
            {isLoading ? (
                <SkeletonLoader />
            ) : (
                <article className="prose prose-invert prose-lg max-w-none prose-h2:font-orbitron prose-h2:text-cyan-300 prose-a:text-cyan-400 hover:prose-a:text-cyan-500">
                    <ReactMarkdown>{articleContent}</ReactMarkdown>
                </article>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                <img src="https://picsum.photos/seed/biology/600/400" alt="Ecosistema" className="rounded-lg object-cover w-full h-64" />
                <img src="https://picsum.photos/seed/science/600/400" alt="Célula" className="rounded-lg object-cover w-full h-64" />
            </div>
        </div>
    );
};

export default Learn;
