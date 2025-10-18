import { GoogleGenAI, Chat, Type } from "@google/genai";
import type { VocabularyItem } from '../types';

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const getAI = () => {
  if (!ai) {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY is not set in environment variables.");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const startChat = () => {
    const genAI = getAI();
    chat = genAI.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are an English teacher helping a student practice conversation. Keep your responses concise and friendly. Ask questions to keep the conversation going. Correct the user\'s grammar mistakes in a gentle and encouraging way.',
        },
    });
};

export const sendMessageToAI = async (message: string): Promise<string> => {
    if (!chat) {
        startChat();
    }
    if (chat) {
        try {
            const result = await chat.sendMessage({ message });
            return result.text;
        } catch (error) {
            console.error("Error sending message to Gemini:", error);
            return "Sorry, I'm having trouble connecting right now. Please try again later.";
        }
    }
    return "Chat not initialized.";
};

export const generateVocabulary = async (topic: string, count: number): Promise<VocabularyItem[]> => {
    const genAI = getAI();
    try {
        const response = await genAI.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate a list of ${count} English vocabulary words related to "${topic}". For each word, provide its meaning in Vietnamese, a simple example sentence, and its IPA pronunciation.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            word: { type: Type.STRING, description: "The English word." },
                            meaning: { type: Type.STRING, description: "The Vietnamese meaning." },
                            example: { type: Type.STRING, description: "An example sentence using the word." },
                            pronunciation: { type: Type.STRING, description: "The IPA phonetic pronunciation." },
                        },
                        required: ["word", "meaning", "example", "pronunciation"],
                    },
                },
            },
        });

        const jsonString = response.text.trim();
        const generatedItems = JSON.parse(jsonString);
        return generatedItems as VocabularyItem[];

    } catch (error) {
        console.error("Error generating vocabulary:", error);
        return [];
    }
};

export const getIPAPronunciation = async (word: string): Promise<string> => {
    const genAI = getAI();
    try {
        const response = await genAI.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `What is the IPA pronunciation for the word "${word}"? Provide only the IPA string in your response, for example: /prəˌnʌnsiˈeɪʃn/. Do not add any other text or explanation.`,
            config: {
                maxOutputTokens: 25,
            },
        });

        const ipa = response.text.trim();
        const ipaMatch = ipa.match(/\/(.*?)\//);
        if (ipaMatch && ipaMatch[0]) {
            return ipaMatch[0];
        }
        
        console.warn(`Could not parse IPA from response: "${ipa}" for word "${word}"`);
        return '';
    } catch (error) {
        console.error(`Error fetching IPA for "${word}":`, error);
        return '';
    }
};