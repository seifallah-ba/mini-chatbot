import viteLogo from '/vite.svg'
import chevronDown from '/chevron-down.svg'

import './ChatbotHeader.css'

const ChatbotHeader = ({ setIsOpen }) => {

    return (
        <div className="chatbot-header">
            <div className="chatbot-info">
                <img src={viteLogo} className="logo" alt="Customer Support" width={20} height={20} />
                <h4>Customer Support</h4>
            </div>
            <div className="chatbot-actions">
                <span className="close-btn" onClick={() => setIsOpen && setIsOpen(false)}>
                    <img src={chevronDown} className="chatbot-toggle-icon" width={24} height={24} />
                </span>
            </div>
        </div>
    )
}

export default ChatbotHeader