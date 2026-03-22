import { useEffect, useRef } from 'react';
import { Message } from '../../types';
import MessageBubble from './MessageBubble';
import Spinner from '../common/Spinner';
import { formatDateSeparator } from '../../utils/formatTime';
import './MessageList.css';

interface MessageListProps {
  messages: Message[];
  loading: boolean;
}

function getDateKey(dateStr: string): string {
  return new Date(dateStr).toDateString();
}

export default function MessageList({ messages, loading }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (loading && messages.length === 0) {
    return (
      <div className="message-list-loading">
        <Spinner size={32} />
      </div>
    );
  }

  let lastDateKey = '';

  return (
    <div className="message-list">
      {messages.map((msg) => {
        const dateKey = getDateKey(msg.createdAt);
        const showDateSeparator = dateKey !== lastDateKey;
        lastDateKey = dateKey;

        return (
          <div key={msg._id}>
            {showDateSeparator && (
              <div className="message-date-separator">
                <span>{formatDateSeparator(msg.createdAt)}</span>
              </div>
            )}
            <MessageBubble message={msg} />
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
