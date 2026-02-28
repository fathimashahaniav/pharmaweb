import './MessageBubble.css';

export default function MessageBubble({ message }) {
    const isMe = message.sender === 'me';
    return (
        <div className={`message-bubble-wrap ${isMe ? 'me' : 'them'}`}>
            <div className={`message-bubble ${isMe ? 'bubble-me' : 'bubble-them'}`}>
                <p className="bubble-text">{message.text}</p>
                <div className="bubble-footer">
                    <span className="bubble-time">{message.time}</span>
                    {isMe && (
                        <span className="read-ticks" aria-label="read">
                            <svg viewBox="0 0 18 18" width="15" height="15" fill="currentColor">
                                <path d="M17.394 5.035l-.57-.444a.434.434 0 0 0-.609.076L8.65 14.222l-3.993-3.992a.434.434 0 0 0-.614 0l-.503.503a.434.434 0 0 0 0 .614l4.496 4.497a.434.434 0 0 0 .615 0L17.47 5.644a.434.434 0 0 0-.076-.609zm-4.97.076l-.57-.444a.434.434 0 0 0-.609.076L7.15 9.18l-1.4-1.399a.434.434 0 0 0-.614 0l-.503.503a.434.434 0 0 0 0 .614l1.902 1.902a.434.434 0 0 0 .615 0L12.5 5.720a.434.434 0 0 0-.076-.609z" />
                            </svg>
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
