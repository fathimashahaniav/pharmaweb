import { ChatProvider } from './context/ChatContext';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import EmptyState from './components/EmptyState';
import { useChat } from './context/ChatContext';
import './App.css';

function AppInner() {
    const { activeChat } = useChat();
    return (
        <div className="app-container">
            <Sidebar />
            <main className="chat-panel">
                {activeChat ? <ChatArea /> : <EmptyState />}
            </main>
        </div>
    );
}

function App() {
    return (
        <ChatProvider>
            <AppInner />
        </ChatProvider>
    );
}

export default App;
