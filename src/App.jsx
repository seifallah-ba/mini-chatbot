import Chatbot from './ChatBot/Chatbot';
import supportLogo from '/support.svg';

function App() {
    return (
        <>
            <Chatbot title="Customer Support" logo={supportLogo} />
        </>
    );
}

export default App;
