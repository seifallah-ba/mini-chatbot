import ChatbotBubble from "./ChatbotBubble/ChatbotBubble"
import "./ChatbotBody.css"

const ChatbotBody = () => {

    return (
        <div className="chatbot-body">
            {
                [1, 2, 3, 4, 5].map((item) => (
                    <ChatbotBubble key={item} />
                ))
            }
        </div>
    )
}

export default ChatbotBody