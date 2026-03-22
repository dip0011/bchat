import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../services/api';
import { Room } from '../types';

interface RoomState {
  myRooms: Room[];
  allRooms: Room[];
  activeRoomId: string | null;
  searchFilter: string;
  status: 'idle' | 'loading' | 'failed';
  error: string | null;
}

const initialState: RoomState = {
  myRooms: [],
  allRooms: [],
  activeRoomId: null,
  searchFilter: '',
  status: 'idle',
  error: null,
};

export const fetchMyRooms = createAsyncThunk('rooms/fetchMyRooms', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/user/rooms');
    return res.data.rooms;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch rooms');
  }
});

export const fetchAllRooms = createAsyncThunk('rooms/fetchAllRooms', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/rooms');
    return res.data.rooms;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch rooms');
  }
});

export const createRoom = createAsyncThunk(
  'rooms/createRoom',
  async (roomName: string, { rejectWithValue }) => {
    try {
      const res = await api.post('/rooms', { roomName });
      return res.data.room;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to create room');
    }
  }
);

export const joinRoom = createAsyncThunk(
  'rooms/joinRoom',
  async (roomId: string, { rejectWithValue }) => {
    try {
      const res = await api.post(`/rooms/${roomId}/join`);
      return res.data.room;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to join room');
    }
  }
);

export const exitRoom = createAsyncThunk(
  'rooms/exitRoom',
  async (roomId: string, { rejectWithValue }) => {
    try {
      await api.post(`/rooms/${roomId}/leave`);
      return roomId;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to leave room');
    }
  }
);

const roomSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {
    setActiveRoomId(state, action: PayloadAction<string | null>) {
      state.activeRoomId = action.payload;
    },
    setSearchFilter(state, action: PayloadAction<string>) {
      state.searchFilter = action.payload;
    },
    updateRoomLastMessage(
      state,
      action: PayloadAction<{
        roomId: string;
        lastMessage: Room['lastMessage'];
      }>
    ) {
      const room = state.myRooms.find((r) => r._id === action.payload.roomId);
      if (room) {
        room.lastMessage = action.payload.lastMessage;
      }
    },
    updateRoomParticipants(
      state,
      action: PayloadAction<{ roomId: string; participants: string[] }>
    ) {
      const { roomId, participants } = action.payload;
      const myRoom = state.myRooms.find((r) => r._id === roomId);
      if (myRoom) {
        myRoom.participants = participants;
      }
      const allRoom = state.allRooms.find((r) => r._id === roomId);
      if (allRoom) {
        allRoom.participants = participants;
      }
    },
    clearRoomError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyRooms.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMyRooms.fulfilled, (state, action) => {
        state.status = 'idle';
        state.myRooms = action.payload;
      })
      .addCase(fetchMyRooms.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      .addCase(fetchAllRooms.fulfilled, (state, action) => {
        state.allRooms = action.payload;
      })
      .addCase(createRoom.fulfilled, (state, action) => {
        state.myRooms.unshift(action.payload);
        state.allRooms.unshift(action.payload);
        state.error = null;
      })
      .addCase(createRoom.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(joinRoom.fulfilled, (state, action) => {
        const exists = state.myRooms.find((r) => r._id === action.payload._id);
        if (!exists) {
          state.myRooms.unshift(action.payload);
        }
        // Update allRooms participant count
        const allRoom = state.allRooms.find((r) => r._id === action.payload._id);
        if (allRoom) {
          allRoom.participants = action.payload.participants;
        }
      })
      .addCase(exitRoom.fulfilled, (state, action) => {
        state.myRooms = state.myRooms.filter((r) => r._id !== action.payload);
        if (state.activeRoomId === action.payload) {
          state.activeRoomId = null;
        }
      });
  },
});

export const { setActiveRoomId, setSearchFilter, updateRoomLastMessage, updateRoomParticipants, clearRoomError } =
  roomSlice.actions;
export default roomSlice.reducer;
