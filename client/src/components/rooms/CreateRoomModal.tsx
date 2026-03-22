import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { createRoom, clearRoomError } from '../../store/roomSlice';
import Modal from '../common/Modal';
import './CreateRoomModal.css';

interface CreateRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateRoomModal({ isOpen, onClose }: CreateRoomModalProps) {
  const [roomName, setRoomName] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const error = useAppSelector((state) => state.rooms.error);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!roomName.trim()) return;

    setLoading(true);
    const result = await dispatch(createRoom(roomName.trim()));
    setLoading(false);

    if (createRoom.fulfilled.match(result)) {
      setRoomName('');
      onClose();
      navigate(`/room/${result.payload._id}`);
    }
  };

  const handleClose = () => {
    setRoomName('');
    dispatch(clearRoomError());
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Room">
      <form className="create-room-form" onSubmit={handleSubmit}>
        {error && <div className="create-room-error">{error}</div>}
        <div className="create-room-field">
          <label htmlFor="roomName">Room Name</label>
          <input
            id="roomName"
            type="text"
            value={roomName}
            onChange={(e) => { setRoomName(e.target.value); dispatch(clearRoomError()); }}
            placeholder="Enter room name"
            autoFocus
            required
          />
        </div>
        <div className="create-room-actions">
          <button type="button" className="create-room-cancel" onClick={handleClose}>
            Cancel
          </button>
          <button type="submit" className="create-room-submit" disabled={loading || !roomName.trim()}>
            {loading ? 'Creating...' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
