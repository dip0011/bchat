import './EmptyChat.css';

export default function EmptyChat() {
  return (
    <div className="empty-chat">
      <div className="empty-chat-icon">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      </div>
      <h2 className="empty-chat-title">Select a conversation</h2>
      <p className="empty-chat-text">Choose a room from the sidebar to start chatting</p>
    </div>
  );
}
