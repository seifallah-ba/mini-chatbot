import { useRef } from 'react';

import './ChatbotFooter.css';

const ChatbotFooter = ({ loading, sendMessage }) => {
    const userInputRef = useRef(null);

    const handleSendMessage = (e) => {
        e.preventDefault();
        const userQuery = userInputRef.current.value.trim();
        if (!userQuery) return;
        userInputRef.current.value = '';
        sendMessage(userQuery);
    };

    return (
        <div className="chatbot-footer">
            <form action="#" className="chatbot-form" onSubmit={handleSendMessage}>
                <input
                    ref={userInputRef}
                    type="text"
                    placeholder="Type your message..."
                    disabled={loading}
                    className="chatbot-user-input"
                    required
                />
                <button type="submit" className="chatbot-send-btn" disabled={loading}>
                    Send
                </button>
            </form>
        </div>
    );
};

export default ChatbotFooter;
