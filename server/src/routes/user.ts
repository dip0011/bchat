import { Router, Request, Response, NextFunction } from 'express';
import { Room } from '../models/Room';
import { Message } from '../models/Message';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// Get rooms the user has joined (with last message)
router.get('/rooms', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;

    const rooms = await Room.find({ participants: userId })
      .populate('createdBy', 'firstName lastName')
      .sort({ createdAt: -1 })
      .lean();

    // Get last message for each room
    const roomsWithLastMessage = await Promise.all(
      rooms.map(async (room) => {
        const lastMessage = await Message.findOne({ roomId: room._id })
          .populate('senderId', 'firstName lastName')
          .sort({ createdAt: -1 })
          .lean();

        return {
          ...room,
          lastMessage: lastMessage
            ? {
                content: lastMessage.content,
                senderId: lastMessage.senderId,
                createdAt: lastMessage.createdAt,
              }
            : null,
        };
      })
    );

    res.json({ success: true, rooms: roomsWithLastMessage });
  } catch (error) {
    next(error);
  }
});

export default router;
