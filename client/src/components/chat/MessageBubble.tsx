import { useAppSelector } from '../../store';
import { Message } from '../../types';
import { formatMessageTime } from '../../utils/formatTime';
import './MessageBubble.css';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const currentUserId = useAppSelector((state) => state.auth.user?._id);
  const isSent = message.senderId._id === currentUserId;

  const senderName = `${message.senderId.firstName} ${message.senderId.lastName}`;
  const time = formatMessageTime(message.createdAt);

  return (
    <div className={`message-bubble-wrapper ${isSent ? 'message-sent' : 'message-received'}`}>
      {!isSent && (
        <div className="message-sender-name">{senderName}</div>
      )}
      <div className={`message-bubble ${isSent ? 'bubble-sent' : 'bubble-received'}`}>
        <p className="message-text">{message.content}</p>
        <span className="message-time">{time}</span>
      </div>
    </div>
  );
}
