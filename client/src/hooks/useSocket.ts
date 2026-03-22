import { useEffect } from 'react';
import { useAppSelector } from '../store';
import { connectSocket } from '../services/socket';

export function useSocket(): void {
  const token = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    if (token) {
      connectSocket(token);
    }
    // Don't disconnect on cleanup — socket persists for the session.
    // disconnectSocket() is called explicitly on logout (SidebarHeader).
  }, [token]);
}
