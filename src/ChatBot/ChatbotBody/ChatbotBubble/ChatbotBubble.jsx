import { memo } from 'react'
import { useChatbotConfig } from '../../../context/ChatbotContext'
import './ChatbotBubble.css'

const ChatbotBubble = memo(({ messages }) => {
    const { logo } = useChatbotConfig()
    const isGroup = messages?.length > 1;

    return (
        <div className={`chatbot-bubble-group ${isGroup ? 'grouped-messages' : ''}`}>
            {
                messages?.map((item, index) => {
                    const isLast = index === messages.length - 1;
                    return (
                        <div className="chatbot-bubble" key={item?.id}>
                            <div className={`message ${item?.role}-message`}>
                                {item.role === 'bot' && logo && (
                                    <img
                                        src={logo}
                                        className="logo"
                                        alt="bot logo"
                                        width={15}
                                        height={15}
                                        style={{ visibility: isLast ? 'visible' : 'hidden' }}
                                    />
                                )}
                                <p className="message-text">{item?.content}</p>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
})

export default ChatbotBubble