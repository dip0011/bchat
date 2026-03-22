import { Room } from '../../types';
import RoomItem from './RoomItem';
import Spinner from '../common/Spinner';
import './RoomList.css';

interface RoomListProps {
  rooms: Room[];
  loading: boolean;
}

export default function RoomList({ rooms, loading }: RoomListProps) {
  if (loading && rooms.length === 0) {
    return (
      <div className="room-list-empty">
        <Spinner />
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <div className="room-list-empty">
        <p className="room-list-empty-text">No rooms yet</p>
        <p className="room-list-empty-sub">Create or join a room to start chatting</p>
      </div>
    );
  }

  return (
    <div className="room-list">
      {rooms.map((room) => (
        <RoomItem key={room._id} room={room} />
      ))}
    </div>
  );
}
