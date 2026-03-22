import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSocket } from '../hooks/useSocket';
import Sidebar from '../components/sidebar/Sidebar';
import ChatArea from '../components/chat/ChatArea';
import EmptyChat from '../components/chat/EmptyChat';
import CreateRoomModal from '../components/rooms/CreateRoomModal';
import BrowseRooms from '../components/rooms/BrowseRooms';
import './ChatPage.css';

export default function ChatPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBrowse, setShowBrowse] = useState(false);

  useSocket();

  const isRoomActive = !!roomId || showBrowse;

  return (
    <div className={`chat-page ${isRoomActive ? 'chat-page--room-active' : ''}`}>
      <Sidebar
        onCreateRoom={() => setShowCreateModal(true)}
        onBrowseRooms={() => setShowBrowse(true)}
      />
      <div className="chat-page-main">
        {showBrowse ? (
          <BrowseRooms onClose={() => setShowBrowse(false)} />
        ) : roomId ? (
          <ChatArea />
        ) : (
          <EmptyChat />
        )}
      </div>
      <CreateRoomModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </div>
  );
}
