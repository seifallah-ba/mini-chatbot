import { useChatbotConfig } from '../../context/ChatbotContext';
import chevronDown from '/chevron-down.svg';

import './ChatbotHeader.css';

const ChatbotHeader = ({ setIsOpen }) => {
    const { title, logo } = useChatbotConfig();

    return (
        <div className="chatbot-header">
            <div className="chatbot-info">
                {logo && <img src={logo} className="logo" width={20} height={20} />}
                <h4>{title}</h4>
            </div>
            <div className="chatbot-actions">
                <span className="close-btn" onClick={() => setIsOpen && setIsOpen(false)}>
                    <img src={chevronDown} className="chatbot-toggle-icon" width={24} height={24} />
                </span>
            </div>
        </div>
    );
};

export default ChatbotHeader;
