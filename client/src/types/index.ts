export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Room {
  _id: string;
  roomName: string;
  createdBy: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  participants: string[];
  createdAt: string;
  lastMessage?: {
    content: string;
    senderId: {
      _id: string;
      firstName: string;
      lastName: string;
    };
    createdAt: string;
  } | null;
}

export interface Message {
  _id: string;
  roomId: string;
  senderId: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  content: string;
  createdAt: string;
}
