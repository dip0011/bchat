import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../store';
import { Room } from '../../types';
import { formatSidebarTime } from '../../utils/formatTime';
import './RoomItem.css';

const AVATAR_COLORS = ['#4f46e5', '#FF6584', '#43AA8B', '#F9C74F', '#577590', '#F3722C', '#90BE6D'];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

interface RoomItemProps {
  room: Room;
}

export default function RoomItem({ room }: RoomItemProps) {
  const navigate = useNavigate();
  const activeRoomId = useAppSelector((state) => state.rooms.activeRoomId);
  const isActive = activeRoomId === room._id;

  const initial = room.roomName.charAt(0).toUpperCase();
  const bgColor = getAvatarColor(room.roomName);

  const lastMessageText = room.lastMessage
    ? room.lastMessage.content.length > 35
      ? room.lastMessage.content.slice(0, 35) + '...'
      : room.lastMessage.content
    : 'No messages yet';

  const time = room.lastMessage
    ? formatSidebarTime(room.lastMessage.createdAt)
    : formatSidebarTime(room.createdAt);

  return (
    <div
      className={`room-item ${isActive ? 'room-item--active' : ''}`}
      onClick={() => navigate(`/room/${room._id}`)}
    >
      <div className="room-item-avatar" style={{ background: bgColor }}>
        {initial}
      </div>
      <div className="room-item-content">
        <div className="room-item-top">
          <span className="room-item-name">{room.roomName}</span>
          <span className="room-item-time">{time}</span>
        </div>
        <div className="room-item-bottom">
          <span className="room-item-preview">{lastMessageText}</span>
          <span className="room-item-members">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            {room.participants.length}
          </span>
        </div>
      </div>
    </div>
  );
}
