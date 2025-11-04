
import React, { useState } from 'react';

const Subscribe: React.FC = () => {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState<'student' | 'teacher'>('student');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the data to a server
        console.log({ name, email, role });
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="bg-gray-800 bg-opacity-50 p-10 rounded-lg border border-gray-700 text-center animate-fadeIn max-w-lg mx-auto">
                <h1 className="text-3xl font-bold font-orbitron mb-4 text-green-400">¡Gracias por suscribirte!</h1>
                <p className="text-lg text-gray-300">Pronto recibirás noticias y materiales exclusivos de Ciencia-Aventura en tu correo.</p>
            </div>
        );
    }

    return (
        <div className="max-w-lg mx-auto text-center animate-fadeIn">
            <h1 className="text-3xl md:text-4xl font-bold font-orbitron mb-4 text-cyan-400">Únete a la Comunidad</h1>
            <p className="text-lg text-gray-300 mb-8">Suscríbete para recibir los últimos artículos, juegos y materiales educativos directamente en tu bandeja de entrada.</p>

            <form onSubmit={handleSubmit} className="bg-gray-800 bg-opacity-50 p-8 rounded-lg border border-gray-700 shadow-2xl shadow-cyan-500/10 space-y-6">
                <div className="text-left">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Nombre</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder="Tu nombre"
                    />
                </div>
                <div className="text-left">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Correo Electrónico</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder="tu.correo@ejemplo.com"
                    />
                </div>
                <fieldset className="text-left">
                    <legend className="block text-sm font-medium text-gray-300 mb-2">Soy un...</legend>
                    <div className="flex gap-4">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input type="radio" name="role" value="student" checked={role === 'student'} onChange={() => setRole('student')} className="form-radio text-cyan-500 bg-gray-700 border-gray-600 focus:ring-cyan-500" />
                            <span>Estudiante</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input type="radio" name="role" value="teacher" checked={role === 'teacher'} onChange={() => setRole('teacher')} className="form-radio text-cyan-500 bg-gray-700 border-gray-600 focus:ring-cyan-500" />
                            <span>Docente</span>
                        </label>
                    </div>
                </fieldset>
                <button
                    type="submit"
                    className="w-full bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-700 transition-colors transform hover:scale-105"
                >
                    Suscribirme Ahora
                </button>
            </form>
        </div>
    );
};

export default Subscribe;
