import ChatbotBody from "./ChatbotBody/ChatbotBody"
import ChatbotFooter from "./ChatbotFooter/ChatbotFooter"
import ChatbotHeader from "./ChatbotHeader/ChatbotHeader"

import "./variables.css"
import "./Chatbot.css"

const Chatbot = () => {

    return (
        <div className="chatbot">
            <ChatbotHeader />
            <ChatbotBody />
            <ChatbotFooter />
        </div>
    )
}

export default Chatbot