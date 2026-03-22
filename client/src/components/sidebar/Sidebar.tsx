import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchMyRooms, setSearchFilter } from '../../store/roomSlice';
import SidebarHeader from './SidebarHeader';
import RoomSearch from './RoomSearch';
import RoomList from './RoomList';
import './Sidebar.css';

interface SidebarProps {
  onCreateRoom: () => void;
  onBrowseRooms: () => void;
}

export default function Sidebar({ onCreateRoom, onBrowseRooms }: SidebarProps) {
  const dispatch = useAppDispatch();
  const { myRooms, searchFilter, status } = useAppSelector((state) => state.rooms);

  useEffect(() => {
    dispatch(fetchMyRooms());
  }, [dispatch]);

  const filteredRooms = myRooms.filter((room) =>
    room.roomName.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="sidebar">
      <SidebarHeader onCreateRoom={onCreateRoom} onBrowseRooms={onBrowseRooms} />
      <RoomSearch
        value={searchFilter}
        onChange={(val) => dispatch(setSearchFilter(val))}
      />
      <RoomList rooms={filteredRooms} loading={status === 'loading'} />
    </div>
  );
}
