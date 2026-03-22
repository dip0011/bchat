import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchAllRooms } from '../../store/roomSlice';
import BrowseRoomItem from './BrowseRoomItem';
import Spinner from '../common/Spinner';
import './BrowseRooms.css';

interface BrowseRoomsProps {
  onClose: () => void;
}

export default function BrowseRooms({ onClose }: BrowseRoomsProps) {
  const dispatch = useAppDispatch();
  const { allRooms, myRooms } = useAppSelector((state) => state.rooms);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dispatch(fetchAllRooms()).then(() => setLoading(false));
  }, [dispatch]);

  const myRoomIds = new Set(myRooms.map((r) => r._id));

  const filtered = allRooms.filter((room) =>
    room.roomName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="browse-rooms">
      <div className="browse-rooms-header">
        <button className="browse-rooms-back" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <h2>Browse Rooms</h2>
      </div>
      <div className="browse-rooms-search">
        <input
          type="text"
          placeholder="Search rooms..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="browse-rooms-list">
        {loading ? (
          <div className="browse-rooms-loading"><Spinner /></div>
        ) : filtered.length === 0 ? (
          <div className="browse-rooms-empty">No rooms found</div>
        ) : (
          filtered.map((room) => (
            <BrowseRoomItem
              key={room._id}
              room={room}
              isJoined={myRoomIds.has(room._id)}
              onClose={onClose}
            />
          ))
        )}
      </div>
    </div>
  );
}
