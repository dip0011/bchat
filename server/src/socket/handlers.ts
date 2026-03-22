import { Server, Socket } from 'socket.io';
import { Message } from '../models/Message';
import { Room } from '../models/Room';
import { User } from '../models/User';
import { logger } from '../utils/logger';

export function registerHandlers(io: Server, socket: Socket): void {
  const user = socket.data.user as { userId: string; email: string };

  socket.on('join-room', async (roomId: string) => {
    try {
      const room = await Room.findById(roomId);
      if (!room) {
        socket.emit('error', { message: 'Room not found' });
        return;
      }

      const isParticipant = room.participants.some(
        (p) => p.toString() === user.userId
      );
      if (!isParticipant) {
        socket.emit('error', { message: 'You are not a participant of this room' });
        return;
      }

      socket.join(`room:${roomId}`);
      logger.info('User joined room', { userId: user.userId, roomId });
    } catch (error) {
      logger.error('Error joining room', { error: String(error) });
    }
  });

  socket.on('leave-room', (roomId: string) => {
    socket.leave(`room:${roomId}`);
    logger.info('User left room socket', { userId: user.userId, roomId });
  });

  socket.on('send-message', async (data: { roomId: string; content: string }) => {
    try {
      const { roomId, content } = data;

      if (!content || !content.trim()) return;

      const room = await Room.findById(roomId);
      if (!room) {
        socket.emit('error', { message: 'Room not found' });
        return;
      }

      const isParticipant = room.participants.some(
        (p) => p.toString() === user.userId
      );
      if (!isParticipant) {
        socket.emit('error', { message: 'You are not a participant of this room' });
        return;
      }

      const message = await Message.create({
        roomId,
        senderId: user.userId,
        content: content.trim(),
      });

      const sender = await User.findById(user.userId).select('firstName lastName').lean();

      const messagePayload = {
        _id: message._id.toString(),
        roomId,
        senderId: {
          _id: user.userId,
          firstName: sender?.firstName || '',
          lastName: sender?.lastName || '',
        },
        content: message.content,
        createdAt: message.createdAt.toISOString(),
      };

      io.to(`room:${roomId}`).emit('receive-message', messagePayload);
    } catch (error) {
      logger.error('Error sending message', { error: String(error) });
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  socket.on('disconnect', () => {
    logger.info('Socket disconnected', { userId: user.userId });
  });
}
