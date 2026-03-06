import './ChatbotFooter.css'

const ChatbotFooter = () => {

    return (
        <div className="chatbot-footer">
            <form action="#" className="chatbot-form">
                <input type="text" placeholder="Type your message..." className='chatbot-input' required />
                <button type="submit" className='chatbot-send-btn'>Send</button>
            </form>
        </div>
    )
}

export default ChatbotFooter