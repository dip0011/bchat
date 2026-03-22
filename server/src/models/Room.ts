import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IRoomDocument extends Document {
  roomName: string;
  createdBy: Types.ObjectId;
  participants: Types.ObjectId[];
  createdAt: Date;
}

const roomSchema = new Schema<IRoomDocument>(
  {
    roomName: { type: String, required: true, unique: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    participants: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Room = mongoose.model<IRoomDocument>('Room', roomSchema);
