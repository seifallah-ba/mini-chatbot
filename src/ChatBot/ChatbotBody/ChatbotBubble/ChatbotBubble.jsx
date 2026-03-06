import viteLogo from '/vite.svg'
import './ChatbotBubble.css'

const ChatbotBubble = () => {

    return (
        <div className="chatbot-bubble">
            <div className="message bot-message">
                <img src={viteLogo} className="logo" alt="Vite logo" width={15} height={15} />
                <p className="message-text">Hello, I am bot</p>
            </div>
            <div className="message user-message">
                <p className="message-text">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas debitis omnis consequuntur ducimus magni? Animi asperiores eos perspiciatis adipisci debitis ipsam doloremque nam minima, ratione facilis molestiae pariatur nobis dignissimos?</p>
            </div>
        </div>
    )
}

export default ChatbotBubble