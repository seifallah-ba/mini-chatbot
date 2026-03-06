import { useState } from "react"
import ChatbotBody from "./ChatbotBody/ChatbotBody"
import ChatbotFooter from "./ChatbotFooter/ChatbotFooter"
import ChatbotHeader from "./ChatbotHeader/ChatbotHeader"

import viteLogo from '/vite.svg'
import chevronDown from '/chevron-down.svg'

import "./variables.css"
import "./Chatbot.css"

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="chatbot-widget">
            <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
                <ChatbotHeader setIsOpen={setIsOpen} />
                <ChatbotBody />
                <ChatbotFooter />
            </div>
            <button className={`chatbot-toggle ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
                <img src={isOpen ? chevronDown : viteLogo} className="chatbot-toggle-icon" width={24} height={24} />
            </button>
        </div>
    )
}

export default Chatbot