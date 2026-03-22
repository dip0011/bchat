import { Router, Request, Response, NextFunction } from 'express';
import { Room } from '../models/Room';
import { Message } from '../models/Message';
import { authenticate } from '../middleware/auth';
import { AppError } from '../utils/errors';
import { getIO } from '../socket';

const router = Router();

router.use(authenticate);

// Get all rooms
router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const rooms = await Room.find()
      .populate('createdBy', 'firstName lastName')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, rooms });
  } catch (error) {
    next(error);
  }
});

// Create a room
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { roomName } = req.body;
    const userId = req.user!.userId;

    if (!roomName || !roomName.trim()) {
      throw new AppError(400, 'Room name is required');
    }

    const existing = await Room.findOne({ roomName: roomName.trim() });
    if (existing) {
      throw new AppError(409, 'A room with this name already exists');
    }

    const room = await Room.create({
      roomName: roomName.trim(),
      createdBy: userId,
      participants: [userId],
    });

    const populated = await Room.findById(room._id)
      .populate('createdBy', 'firstName lastName')
      .lean();

    res.status(201).json({ success: true, room: populated });
  } catch (error) {
    next(error);
  }
});

// Join a room
router.post('/:id/join', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const room = await Room.findById(id);
    if (!room) {
      throw new AppError(404, 'Room not found');
    }

    await Room.findByIdAndUpdate(id, {
      $addToSet: { participants: userId },
    });

    const updated = await Room.findById(id)
      .populate('createdBy', 'firstName lastName')
      .lean();

    // Broadcast participant update to everyone in the room
    getIO().to(`room:${id}`).emit('room-participants-updated', {
      roomId: id,
      participants: updated?.participants || [],
    });

    res.json({ success: true, room: updated });
  } catch (error) {
    next(error);
  }
});

// Leave a room
router.post('/:id/leave', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    await Room.findByIdAndUpdate(id, {
      $pull: { participants: userId },
    });

    // Broadcast participant update to everyone still in the room
    const updated = await Room.findById(id).lean();
    getIO().to(`room:${id}`).emit('room-participants-updated', {
      roomId: id,
      participants: updated?.participants || [],
    });

    res.json({ success: true, message: 'Left the room' });
  } catch (error) {
    next(error);
  }
});

// Get messages for a room
router.get('/:id/messages', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const limit = parseInt(req.query.limit as string) || 50;
    const offset = parseInt(req.query.offset as string) || 0;

    const room = await Room.findById(id);
    if (!room) {
      throw new AppError(404, 'Room not found');
    }

    const messages = await Message.find({ roomId: id })
      .populate('senderId', 'firstName lastName')
      .sort({ createdAt: 1 })
      .skip(offset)
      .limit(limit)
      .lean();

    res.json({ success: true, messages });
  } catch (error) {
    next(error);
  }
});

export default router;
