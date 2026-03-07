import { useMemo, useState } from 'react';

import { ChatbotProvider } from '../context/ChatbotContext';
import { useChat } from '../hooks/useChatbot';
import { groupUserMessages } from '../utils/groupUserMessages';
import ChatbotBody from './ChatbotBody/ChatbotBody';
import ChatbotFooter from './ChatbotFooter/ChatbotFooter';
import ChatbotHeader from './ChatbotHeader/ChatbotHeader';
import chevronDown from '/chevron-down.svg';

import './Chatbot.css';
import './variables.css';

const Chatbot = ({ title = 'Customer Support', logo }) => {
    const { messages, sendMessage, loading, error } = useChat();
    const [isOpen, setIsOpen] = useState(true);

    const groupedMessages = useMemo(() => groupUserMessages(messages), [messages]);

    return (
        <ChatbotProvider title={title} logo={logo}>
            <div className="chatbot-widget">
                <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
                    <ChatbotHeader setIsOpen={setIsOpen} />
                    <ChatbotBody chatMessages={groupedMessages} />
                    {error && <h2 className="chatbot-error">{error}</h2>}
                    <ChatbotFooter loading={loading} sendMessage={sendMessage} />
                </div>
                {/* ChatbotToggle */}
                <button
                    className={`chatbot-toggle ${isOpen ? 'open' : ''}`}
                    data-testid="chatbot-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <img
                        src={isOpen ? chevronDown : logo}
                        className="chatbot-toggle-icon"
                        width={24}
                        height={24}
                    />
                </button>
            </div>
        </ChatbotProvider>
    );
};

export default Chatbot;
