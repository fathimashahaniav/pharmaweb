import { useChat } from '../context/ChatContext';
import ChatListItem from './ChatListItem';
import './Sidebar.css';

export default function Sidebar() {
    const { chats, searchQuery, setSearchQuery } = useChat();

    return (
        <aside className="sidebar">
            {/* Header */}
            <div className="sidebar-header">
                <div className="sidebar-avatar me">Me</div>
                <div className="sidebar-icons">
                    <button className="icon-btn" title="New chat" aria-label="New chat">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                            <path d="M19.005 3.175H4.674C3.642 3.175 3 3.789 3 4.821V21.02l3.544-3.514h12.461c1.033 0 2.064-.689 2.064-1.722V4.821c-.001-1.033-1.032-1.646-2.064-1.646zm-4.989 9.869H7.041V11.1h6.975v1.944zm3-4H7.041V7.1h9.975v1.944z" />
                        </svg>
                    </button>
                    <button className="icon-btn" title="Menu" aria-label="Menu">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                            <path d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Search */}
            <div className="search-container">
                <div className="search-bar">
                    <svg className="search-icon" viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M15.009 13.805h-.636l-.22-.219a5.184 5.184 0 0 0 1.256-3.386 5.207 5.207 0 1 0-5.207 5.208 5.183 5.183 0 0 0 3.385-1.255l.221.22v.635l4.004 3.999 1.194-1.195-3.997-4.007zm-4.808 0a3.605 3.605 0 1 1 0-7.21 3.605 3.605 0 0 1 0 7.21z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search or start new chat"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                        aria-label="Search chats"
                    />
                    {searchQuery && (
                        <button className="clear-search" onClick={() => setSearchQuery('')} aria-label="Clear search">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            {/* Chat list */}
            <div className="chat-list" role="list">
                {chats.length === 0 ? (
                    <div className="no-results">No chats found</div>
                ) : (
                    chats.map(chat => <ChatListItem key={chat.id} chat={chat} />)
                )}
            </div>
        </aside>
    );
}
