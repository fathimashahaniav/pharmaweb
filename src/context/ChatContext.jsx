import { createContext, useContext, useState } from 'react';
import { contacts as initialContacts, messagesMap as initialMessages } from '../data/dummyData';

const ChatContext = createContext();

export function ChatProvider({ children }) {
    const [chats, setChats] = useState(initialContacts);
    const [activeChat, setActiveChat] = useState(null);
    const [messages, setMessages] = useState(initialMessages);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredChats = chats.filter(chat =>
        chat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const sendMessage = (text) => {
        if (!text.trim() || !activeChat) return;
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const newMsg = {
            id: Date.now(),
            text: text.trim(),
            time: timeStr,
            sender: 'me',
        };
        setMessages(prev => ({
            ...prev,
            [activeChat]: [...(prev[activeChat] || []), newMsg],
        }));
        // Update last message preview in sidebar
        setChats(prev =>
            prev.map(chat =>
                chat.id === activeChat
                    ? { ...chat, lastMessage: text.trim(), time: timeStr, unread: 0 }
                    : chat
            )
        );
    };

    const selectChat = (id) => {
        setActiveChat(id);
        // Clear unread on selection
        setChats(prev =>
            prev.map(chat => (chat.id === id ? { ...chat, unread: 0 } : chat))
        );
    };

    return (
        <ChatContext.Provider
            value={{
                chats: filteredChats,
                allChats: chats,
                activeChat,
                setActiveChat: selectChat,
                messages,
                sendMessage,
                searchQuery,
                setSearchQuery,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
}

export const useChat = () => useContext(ChatContext);
