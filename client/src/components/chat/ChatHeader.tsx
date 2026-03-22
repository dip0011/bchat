import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../store';
import { exitRoom, fetchMyRooms } from '../../store/roomSlice';
import { Room } from '../../types';
import './ChatHeader.css';

const AVATAR_COLORS = ['#4f46e5', '#FF6584', '#43AA8B', '#F9C74F', '#577590', '#F3722C', '#90BE6D'];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

interface ChatHeaderProps {
  room: Room;
}

export default function ChatHeader({ room }: ChatHeaderProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleExit = async () => {
    await dispatch(exitRoom(room._id));
    dispatch(fetchMyRooms());
    navigate('/');
  };

  const initial = room.roomName.charAt(0).toUpperCase();
  const bgColor = getAvatarColor(room.roomName);

  return (
    <div className="chat-header">
      <div className="chat-header-left">
        <button className="chat-header-back" onClick={() => navigate('/')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div className="chat-header-avatar" style={{ background: bgColor }}>
          {initial}
        </div>
        <div className="chat-header-info">
          <h2 className="chat-header-name">{room.roomName}</h2>
          <span className="chat-header-members">
            {room.participants.length} participant{room.participants.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
      <button className="chat-header-exit" onClick={handleExit}>
        Exit Room
      </button>
    </div>
  );
}
