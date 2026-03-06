import viteLogo from '/vite.svg'
import './ChatbotHeader.css'

const ChatbotHeader = () => {

    return (
        <div className="chatbot-header">
            <div className="chatbot-info">
                <img src={viteLogo} className="logo" alt="Customer Support" width={20} height={20} />
                <h4>Customer Support</h4>
            </div>
            <div className="chatbot-actions">
                <span className="close-btn">x</span>
            </div>
        </div>
    )
}

export default ChatbotHeader