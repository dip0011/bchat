import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../store';
import { joinRoom, fetchMyRooms } from '../../store/roomSlice';
import { Room } from '../../types';
import './BrowseRoomItem.css';

const AVATAR_COLORS = ['#4f46e5', '#FF6584', '#43AA8B', '#F9C74F', '#577590', '#F3722C', '#90BE6D'];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

interface BrowseRoomItemProps {
  room: Room;
  isJoined: boolean;
  onClose: () => void;
}

export default function BrowseRoomItem({ room, isJoined, onClose }: BrowseRoomItemProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [joining, setJoining] = useState(false);

  const handleJoin = async () => {
    setJoining(true);
    await dispatch(joinRoom(room._id));
    await dispatch(fetchMyRooms());
    setJoining(false);
    onClose();
    navigate(`/room/${room._id}`);
  };

  const handleOpen = () => {
    onClose();
    navigate(`/room/${room._id}`);
  };

  const initial = room.roomName.charAt(0).toUpperCase();
  const bgColor = getAvatarColor(room.roomName);

  return (
    <div className="browse-room-item">
      <div className="browse-room-avatar" style={{ background: bgColor }}>
        {initial}
      </div>
      <div className="browse-room-info">
        <span className="browse-room-name">{room.roomName}</span>
        <span className="browse-room-meta">
          {room.participants.length} participant{room.participants.length !== 1 ? 's' : ''}
        </span>
      </div>
      {isJoined ? (
        <button className="browse-room-btn browse-room-open" onClick={handleOpen}>
          Open
        </button>
      ) : (
        <button
          className="browse-room-btn browse-room-join"
          onClick={handleJoin}
          disabled={joining}
        >
          {joining ? 'Joining...' : 'Join'}
        </button>
      )}
    </div>
  );
}
