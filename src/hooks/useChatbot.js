import { useReducer } from 'react';

import { fetchBotReply } from '../services/chatbotApi';
import { chatReducer, initialState } from '../store/chatbotReducer';

export function useChat() {
    const [state, dispatch] = useReducer(chatReducer, initialState);

    async function sendMessage(text) {
        const userMessage = {
            id: crypto.randomUUID(),
            role: 'user',
            content: text,
            createdAt: Date.now(),
        };

        dispatch({ type: 'ADD_MESSAGE', payload: userMessage });
        dispatch({ type: 'SET_LOADING', payload: true });

        try {
            const botId = crypto.randomUUID();
            const botMessage = {
                id: crypto.randomUUID(),
                role: 'bot',
                content: 'Thinking...',
                createdAt: Date.now(),
            };
            dispatch({ type: 'ADD_MESSAGE', payload: botMessage });
            const reply = await fetchBotReply(text);

            dispatch({
                type: 'UPDATE_MESSAGE',
                payload: { ...botMessage, content: reply },
            });
        } catch {
            dispatch({ type: 'SET_ERROR', payload: 'Bot failed to respond' });
        }

        dispatch({ type: 'SET_LOADING', payload: false });
    }

    return {
        ...state,
        sendMessage,
    };
}
