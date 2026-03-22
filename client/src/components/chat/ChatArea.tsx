import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchMessages } from '../../store/messageSlice';
import { setActiveRoomId } from '../../store/roomSlice';
import { emitJoinRoom, emitLeaveRoom } from '../../services/socket';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import './ChatArea.css';

export default function ChatArea() {
  const { roomId } = useParams<{ roomId: string }>();
  const dispatch = useAppDispatch();
  const prevRoomRef = useRef<string | null>(null);

  const room = useAppSelector((state) =>
    state.rooms.myRooms.find((r) => r._id === roomId)
  );
  const messages = useAppSelector((state) =>
    roomId ? state.messages.byRoomId[roomId] || [] : []
  );
  const fetchStatus = useAppSelector((state) =>
    roomId ? state.messages.fetchStatus[roomId] : 'idle'
  );

  useEffect(() => {
    if (!roomId) return;

    // Leave previous room socket
    if (prevRoomRef.current && prevRoomRef.current !== roomId) {
      emitLeaveRoom(prevRoomRef.current);
    }

    // Set active room in Redux
    dispatch(setActiveRoomId(roomId));

    // Fetch messages
    dispatch(fetchMessages(roomId));

    // Join socket room
    emitJoinRoom(roomId);

    prevRoomRef.current = roomId;

    return () => {
      if (roomId) {
        emitLeaveRoom(roomId);
      }
    };
  }, [roomId, dispatch]);

  if (!roomId || !room) {
    return null;
  }

  return (
    <div className="chat-area">
      <ChatHeader room={room} />
      <MessageList messages={messages} loading={fetchStatus === 'loading'} />
      <MessageInput roomId={roomId} />
    </div>
  );
}
