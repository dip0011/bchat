import { useAppDispatch } from '../../store';
import { logout } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { disconnectSocket } from '../../services/socket';
import './SidebarHeader.css';

interface SidebarHeaderProps {
  onCreateRoom: () => void;
  onBrowseRooms: () => void;
}

export default function SidebarHeader({ onCreateRoom, onBrowseRooms }: SidebarHeaderProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    disconnectSocket();
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="sidebar-header">
      <h1 className="sidebar-title">My Chats</h1>
      <div className="sidebar-actions">
        <button className="sidebar-btn browse-btn" onClick={onBrowseRooms} title="Browse rooms">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </button>
        <button className="sidebar-btn create-btn" onClick={onCreateRoom} title="Create room">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
        <button className="sidebar-btn logout-btn" onClick={handleLogout} title="Logout">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
