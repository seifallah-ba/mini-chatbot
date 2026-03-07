import viteLogo from '/vite.svg'
import './ChatbotBubble.css'

const ChatbotBubble = ({ item }) => {

    return (
        <div className="chatbot-bubble">
            <div className={`message ${item?.role}-message`}>
                {item.role === 'bot' && <img src={viteLogo} className="logo" alt="bot logo" width={15} height={15} />}
                <p className="message-text">{item?.content}</p>
            </div>

        </div>
    )
}

export default ChatbotBubble