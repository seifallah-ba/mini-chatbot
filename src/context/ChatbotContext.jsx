import { createContext, useContext } from 'react';

const ChatbotContext = createContext({
    title: 'Customer Support',
    logo: ''
});

export const ChatbotProvider = ({ title, logo, children }) => {
    return (
        <ChatbotContext.Provider value={{ title, logo }}>
            {children}
        </ChatbotContext.Provider>
    );
};

export const useChatbotConfig = () => {
    const context = useContext(ChatbotContext);
    if (!context) {
        throw new Error('useChatbotConfig must be used within a ChatbotProvider');
    }
    return context;
};
