import ChatbotBubble from "./ChatbotBubble/ChatbotBubble"
import "./ChatbotBody.css"
import { useEffect, useRef } from "react"

const ChatbotBody = ({ chatMessages }) => {
    const chatbotRef = useRef()

    useEffect(() => {
        chatbotRef?.current?.scrollTo({ top: chatbotRef.current.scrollHeight, behaviour: 'smooth' })
            , [chatMessages]
    })
    return (
        <div ref={chatbotRef} className="chatbot-body">
            {
                chatMessages?.map((item, id) => (
                    <ChatbotBubble key={id} messages={item} />
                ))
            }
        </div>
    )
}

export default ChatbotBody