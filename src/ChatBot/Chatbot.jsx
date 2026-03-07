import { useEffect, useRef, useState, useMemo } from "react"

import { useChat } from "../hooks/useChatbot"

import ChatbotBody from "./ChatbotBody/ChatbotBody"
import ChatbotFooter from "./ChatbotFooter/ChatbotFooter"
import ChatbotHeader from "./ChatbotHeader/ChatbotHeader"

import supportLogo from '/support.svg'
import chevronDown from '/chevron-down.svg'

import "./variables.css"
import "./Chatbot.css"
import { groupUserMessages } from "../utils/groupUserMessages"

const Chatbot = () => {
    const { messages, sendMessage, loading, error } = useChat()
    const [isOpen, setIsOpen] = useState(true)

    const groupedMessages = useMemo(() => groupUserMessages(messages), [messages])

    return (
        <div className="chatbot-widget">
            <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
                <ChatbotHeader title="Customer Support" logo={supportLogo} setIsOpen={setIsOpen} />
                <ChatbotBody chatMessages={groupedMessages} />
                {error && <h2 className="chatbot-error">{error}</h2>}
                <ChatbotFooter loading={loading} sendMessage={sendMessage} />
            </div>
            {/* ChatbotToggle */}
            <button className={`chatbot-toggle ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
                <img src={isOpen ? chevronDown : supportLogo} className="chatbot-toggle-icon" width={24} height={24} />
            </button>
        </div>
    )
}

export default Chatbot