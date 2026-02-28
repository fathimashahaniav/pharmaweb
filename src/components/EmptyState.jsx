import './EmptyState.css';

export default function EmptyState() {
    return (
        <div className="empty-state">
            <div className="empty-state-icon">
                <svg viewBox="0 0 303 172" width="320" height="182" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="151.5" cy="86" r="86" fill="#202C33" />
                    <path
                        d="M151.5 40.5C123.886 40.5 101.5 62.886 101.5 90.5C101.5 100.22 104.262 109.305 109.046 117H103L115 132H152C179.614 132 202 109.614 202 82C202 54.386 179.114 40.5 151.5 40.5Z"
                        fill="#2A3942"
                    />
                    <circle cx="139" cy="87" r="5" fill="#8696A0" />
                    <circle cx="152" cy="87" r="5" fill="#8696A0" />
                    <circle cx="165" cy="87" r="5" fill="#8696A0" />
                </svg>
            </div>
            <h2 className="empty-state-title">WhatsApp Web</h2>
            <p className="empty-state-subtitle">
                Send and receive messages without keeping your phone online.
                <br />
                Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
            </p>
            <div className="empty-state-footer">
                <svg viewBox="0 0 16 16" width="14" height="14" fill="#8696A0">
                    <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm1 10.5a.5.5 0 0 1-1 0v-4a.5.5 0 0 1 1 0v4zm0-6a.5.5 0 0 1-1 0V5a.5.5 0 0 1 1 0v.5z" />
                </svg>
                <span>Your personal messages are end-to-end encrypted</span>
            </div>
        </div>
    );
}
