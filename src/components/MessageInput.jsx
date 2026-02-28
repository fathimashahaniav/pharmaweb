import { useState } from 'react';
import { useChat } from '../context/ChatContext';
import './MessageInput.css';

export default function MessageInput() {
    const [text, setText] = useState('');
    const { sendMessage } = useChat();

    const handleSend = () => {
        if (!text.trim()) return;
        sendMessage(text);
        setText('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="message-input-bar">
            <button className="icon-btn emoji-btn" title="Emoji" aria-label="Emoji picker">
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                    <path d="M9.153 11.603c.795 0 1.439-.879 1.439-1.962s-.644-1.962-1.439-1.962-1.439.879-1.439 1.962.644 1.962 1.439 1.962zm-3.204 1.362c-.026-.307-.131 5.218 6.063 5.551 6.066-.25 6.066-5.551 6.066-5.551-6.078 1.416-12.129 0-12.129 0zm11.363 1.108s-.669 1.959-5.051 1.959c-3.505 0-5.388-1.164-5.607-1.959 0 0 5.912 1.055 10.658 0zM11.804 1.011C5.609 1.011.978 5.614.978 11.772s4.631 10.761 10.826 10.761S22.63 17.93 22.63 11.772c0-6.187-4.658-10.761-10.826-10.761zm0 19.366c-4.885 0-8.891-3.991-8.891-8.605 0-4.614 4.006-8.558 8.891-8.558 4.886 0 8.891 3.944 8.891 8.558 0 4.592-3.981 8.605-8.891 8.605zm3.814-8.161c-.795 0-1.439.879-1.439 1.962s.644 1.962 1.439 1.962 1.439-.879 1.439-1.962-.644-1.962-1.439-1.962z" />
                </svg>
            </button>
            <button className="icon-btn attach-btn" title="Attach" aria-label="Attach file">
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                    <path d="M1.816 15.556v.002c0 1.502.584 2.912 1.646 3.972s2.472 1.647 3.974 1.647a5.58 5.58 0 0 0 3.972-1.645l9.547-9.548c.769-.768 1.147-1.767 1.058-2.817-.079-.968-.548-1.927-1.319-2.698-1.594-1.592-4.068-1.711-5.517-.262l-7.916 7.915c-.881.881-.792 2.25.214 3.261.959.958 2.423 1.053 3.263.215l5.511-5.512c.28-.28.267-.722.053-.936l-.244-.244c-.191-.191-.567-.349-.957.04l-5.506 5.506c-.18.18-.635.127-.976-.214-.098-.097-.576-.613-.213-.973l7.915-7.917c.818-.817 2.267-.699 3.23.262.5.501.802 1.1.849 1.685.051.573-.156 1.111-.589 1.543l-9.547 9.549a3.97 3.97 0 0 1-2.829 1.171 3.975 3.975 0 0 1-2.83-1.173 3.973 3.973 0 0 1-1.172-2.828c0-1.071.415-2.076 1.172-2.83l7.209-7.211c.157-.157.406-.216.618-.012l.242.244c.175.178.259.554-.009.82l-7.209 7.211A1.851 1.851 0 0 0 1.816 15.556z" />
                </svg>
            </button>

            <textarea
                className="message-textarea"
                placeholder="Type a message"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                aria-label="Message input"
            />

            <button
                className={`send-btn ${text.trim() ? 'active' : ''}`}
                onClick={handleSend}
                disabled={!text.trim()}
                title="Send message"
                aria-label="Send message"
            >
                {text.trim() ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                        <path d="M1.101 21.757L23.8 12.028 1.101 2.3l.011 7.912 13.623 1.816-13.623 1.817-.011 7.912z" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                        <path d="M11.999 14.942c2.001 0 3.531-1.53 3.531-3.531V4.35c0-2.001-1.53-3.531-3.531-3.531S8.468 2.35 8.468 4.35v7.061c0 2.001 1.53 3.531 3.531 3.531zm6.238-3.53c0 3.531-2.942 6.002-6.237 6.002s-6.237-2.471-6.237-6.002H3.761c0 4.001 3.178 7.297 7.061 7.885v3.884h2.354v-3.884c3.884-.588 7.061-3.884 7.061-7.885h-2.001z" />
                    </svg>
                )}
            </button>
        </div>
    );
}
