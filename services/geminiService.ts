
import { GoogleGenAI, Type } from "@google/genai";
import { GalileanQuestion, QuizQuestion } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const galileanQuestionSchema = {
    type: Type.OBJECT,
    properties: {
        question: { type: Type.STRING },
        answers: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    answer: { type: Type.STRING },
                    points: { type: Type.INTEGER }
                },
                required: ['answer', 'points']
            }
        }
    },
    required: ['question', 'answers']
};

const quizQuestionSchema = {
    type: Type.OBJECT,
    properties: {
        question: { type: Type.STRING },
        options: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
        },
        correctAnswer: { type: Type.STRING }
    },
    required: ['question', 'options', 'correctAnswer']
};

export const generateArticle = async (topic: string): Promise<string> => {
    try {
        const prompt = `Escribe un artículo educativo y atractivo para niños de 10 a 12 años sobre '${topic}'. El artículo debe estar en español. Incluye secciones sobre sus características principales (nacen, crecen, se relacionan, se reproducen y mueren), su clasificación en los 5 reinos, y la importancia de los ecosistemas. Utiliza un lenguaje claro, ejemplos sencillos y un tono entusiasta. Formatea la respuesta con markdown, usando ## para los títulos de sección y - para listas.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error generating article:", error);
        return "Hubo un error al generar el contenido. Por favor, intenta de nuevo más tarde.";
    }
};

export const generateGalileanQuestions = async (): Promise<GalileanQuestion[]> => {
    try {
        const prompt = "Crea 5 preguntas para un juego de estilo '100 Mexicanos Dijeron' llamado '100 Galileanos Dicen'. El tema es Ciencias Naturales para niños. Para cada pregunta, proporciona las 5 respuestas más populares y sus puntos correspondientes (sobre 100). Responde en español.";
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.ARRAY,
                    items: galileanQuestionSchema
                }
            }
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error generating Galilean questions:", error);
        return [];
    }
};

export const generateQuizQuestions = async (): Promise<QuizQuestion[]> => {
    try {
        const prompt = "Crea 5 preguntas de opción múltiple sobre los seres vivos y ecosistemas para niños de primaria. Cada pregunta debe tener 4 opciones y una respuesta correcta. Responde en español.";
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.ARRAY,
                    items: quizQuestionSchema
                }
            }
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error generating quiz questions:", error);
        return [];
    }
};
