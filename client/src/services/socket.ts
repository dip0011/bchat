import { io, Socket } from 'socket.io-client';
import { store } from '../store';
import { addMessage } from '../store/messageSlice';
import { updateRoomLastMessage, updateRoomParticipants } from '../store/roomSlice';
import { Message } from '../types';

let socket: Socket | null = null;
let currentRoomId: string | null = null;

export function connectSocket(token: string): Socket {
  if (socket?.connected) return socket;

  // If socket exists but is disconnected, clean it up
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
  }

  socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001', {
    auth: { token },
    transports: ['websocket', 'polling'],
  });

  socket.on('connect', () => {
    console.log('Socket connected:', socket!.id);
    // Rejoin the current room on connect/reconnect
    if (currentRoomId) {
      socket!.emit('join-room', currentRoomId);
    }
  });

  socket.on('receive-message', (message: Message) => {
    store.dispatch(addMessage(message));
    store.dispatch(
      updateRoomLastMessage({
        roomId: message.roomId,
        lastMessage: {
          content: message.content,
          senderId: message.senderId,
          createdAt: message.createdAt,
        },
      })
    );
  });

  socket.on('room-participants-updated', (data: { roomId: string; participants: string[] }) => {
    store.dispatch(updateRoomParticipants(data));
  });

  socket.on('connect_error', (error) => {
    console.error('Socket connection error:', error.message);
  });

  socket.on('disconnect', (reason) => {
    console.log('Socket disconnected:', reason);
  });

  return socket;
}

export function getSocket(): Socket | null {
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
  currentRoomId = null;
}

export function emitJoinRoom(roomId: string): void {
  currentRoomId = roomId;
  if (socket?.connected) {
    socket.emit('join-room', roomId);
  }
  // If not connected yet, the 'connect' handler will auto-join
}

export function emitLeaveRoom(roomId: string): void {
  if (currentRoomId === roomId) {
    currentRoomId = null;
  }
  socket?.emit('leave-room', roomId);
}

export function emitSendMessage(roomId: string, content: string): void {
  socket?.emit('send-message', { roomId, content });
}

// Auto-connect on module load if token exists (ensures socket is
// available before child component effects try to join rooms)
const savedToken = localStorage.getItem('bchat_token');
if (savedToken) {
  connectSocket(savedToken);
}
