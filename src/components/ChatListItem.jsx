import { useChat } from '../context/ChatContext';
import './ChatListItem.css';

export default function ChatListItem({ chat }) {
    const { activeChat, setActiveChat } = useChat();
    const isActive = activeChat === chat.id;

    return (
        <div
            className={`chat-list-item ${isActive ? 'active' : ''}`}
            onClick={() => setActiveChat(chat.id)}
            role="listitem"
            aria-selected={isActive}
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setActiveChat(chat.id)}
        >
            <div className="avatar-wrap">
                <div className="avatar" style={{ background: chat.avatarColor }}>
                    {chat.avatar}
                </div>
                {chat.online && <span className="online-dot" aria-label="online" />}
            </div>

            <div className="chat-info">
                <div className="chat-top-row">
                    <span className="chat-name">{chat.name}</span>
                    <span className={`chat-time ${chat.unread > 0 ? 'unread-time' : ''}`}>{chat.time}</span>
                </div>
                <div className="chat-bottom-row">
                    <span className="last-message">{chat.lastMessage}</span>
                    {chat.unread > 0 && (
                        <span className="unread-badge" aria-label={`${chat.unread} unread messages`}>
                            {chat.unread > 99 ? '99+' : chat.unread}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
