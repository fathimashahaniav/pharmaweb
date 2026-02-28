import { useRef, useEffect } from 'react';
import { useChat } from '../context/ChatContext';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import './ChatArea.css';

export default function ChatArea() {
    const { activeChat, allChats, messages } = useChat();
    const msgListRef = useRef(null);

    const chat = allChats.find(c => c.id === activeChat);
    const chatMessages = messages[activeChat] || [];

    useEffect(() => {
        if (msgListRef.current) {
            msgListRef.current.scrollTop = msgListRef.current.scrollHeight;
        }
    }, [chatMessages]);

    if (!chat) return null;

    return (
        <div className="chat-area">
            {/* Chat header */}
            <div className="chat-header">
                <div className="chat-header-info">
                    <div className="avatar header-avatar" style={{ background: chat.avatarColor }}>
                        {chat.avatar}
                    </div>
                    <div className="header-text">
                        <span className="header-name">{chat.name}</span>
                        <span className="header-status">
                            {chat.online ? (
                                <span className="status-online">online</span>
                            ) : (
                                <span className="status-offline">{chat.about || 'last seen recently'}</span>
                            )}
                        </span>
                    </div>
                </div>
                <div className="header-icons">
                    <button className="icon-btn" title="Video call" aria-label="Video call">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                            <path d="M15 8v8H5V8h10m1-2H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4V7a1 1 0 0 0-1-1z" />
                        </svg>
                    </button>
                    <button className="icon-btn" title="Voice call" aria-label="Voice call">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
                        </svg>
                    </button>
                    <button className="icon-btn" title="Search" aria-label="Search in chat">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                            <path d="M15.009 13.805h-.636l-.22-.219a5.184 5.184 0 0 0 1.256-3.386 5.207 5.207 0 1 0-5.207 5.208 5.183 5.183 0 0 0 3.385-1.255l.221.22v.635l4.004 3.999 1.194-1.195-3.997-4.007zm-4.808 0a3.605 3.605 0 1 1 0-7.21 3.605 3.605 0 0 1 0 7.21z" />
                        </svg>
                    </button>
                    <button className="icon-btn" title="Menu" aria-label="More options">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                            <path d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Messages */}
            <div className="message-list" ref={msgListRef}>
                <div className="message-date-badge">Today</div>
                {chatMessages.map(msg => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}
            </div>

            {/* Input */}
            <MessageInput />
        </div>
    );
}
