import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IMessageDocument extends Document {
  roomId: Types.ObjectId;
  senderId: Types.ObjectId;
  content: string;
  createdAt: Date;
}

const messageSchema = new Schema<IMessageDocument>(
  {
    roomId: { type: Schema.Types.ObjectId, ref: 'Room', required: true, index: true },
    senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

messageSchema.index({ roomId: 1, createdAt: 1 });

export const Message = mongoose.model<IMessageDocument>('Message', messageSchema);
