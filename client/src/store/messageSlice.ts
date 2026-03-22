import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../services/api';
import { Message } from '../types';

interface MessageState {
  byRoomId: Record<string, Message[]>;
  fetchStatus: Record<string, 'idle' | 'loading' | 'done'>;
}

const initialState: MessageState = {
  byRoomId: {},
  fetchStatus: {},
};

export const fetchMessages = createAsyncThunk(
  'messages/fetchMessages',
  async (roomId: string, { rejectWithValue }) => {
    try {
      const res = await api.get(`/rooms/${roomId}/messages`);
      return { roomId, messages: res.data.messages };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch messages');
    }
  }
);

const messageSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    addMessage(state, action: PayloadAction<Message>) {
      const msg = action.payload;
      if (!state.byRoomId[msg.roomId]) {
        state.byRoomId[msg.roomId] = [];
      }
      // Avoid duplicates
      const exists = state.byRoomId[msg.roomId].some((m) => m._id === msg._id);
      if (!exists) {
        state.byRoomId[msg.roomId].push(msg);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state, action) => {
        state.fetchStatus[action.meta.arg] = 'loading';
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        const { roomId, messages } = action.payload;
        state.byRoomId[roomId] = messages;
        state.fetchStatus[roomId] = 'done';
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.fetchStatus[action.meta.arg] = 'idle';
      });
  },
});

export const { addMessage } = messageSlice.actions;
export default messageSlice.reducer;
