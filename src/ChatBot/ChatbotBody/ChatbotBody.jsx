import { memo, useEffect, useRef } from 'react';

import ChatbotBubble from './ChatbotBubble/ChatbotBubble';

import './ChatbotBody.css';

const ChatbotBody = memo(({ chatMessages }) => {
    const chatbotRef = useRef();

    useEffect(() => {
        chatbotRef?.current?.scrollTo({
            top: chatbotRef.current.scrollHeight,
            behaviour: 'smooth',
        });
    }, [chatMessages]);

    return (
        <div ref={chatbotRef} className="chatbot-body">
            {chatMessages?.map((item) => (
                <ChatbotBubble key={item[0]?.id} messages={item} />
            ))}
        </div>
    );
});

export default ChatbotBody;
